'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { PythonBlock, PythonEditor } from './code';
import { runCases } from './run-cases';

const DURATION = 70 * 60 * 1000;
const POINTS_PER_TASK = 5;

function Fmt({ text }) {
  return text.split(/`([^`]+)`/).map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

function shuffledOptions(options) {
  const order = options.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function remainingSeconds(deadline) {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}

function TestFeedback({ results, label }) {
  return (
    <div className="out">
      {results.map(({ ok, detail }, i) => (
        <div key={i} className={ok ? 'ok-t' : 'bad-t'}>
          {label} {i + 1} · {detail}
        </div>
      ))}
    </div>
  );
}

function SampleCheck({ code, samples }) {
  const [running, setRunning] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function runSamples() {
    setRunning(true);
    setFeedback(null);
    try {
      const results = await runCases(code, samples);
      setFeedback({ results });
    } catch (error) {
      setFeedback({ error: error.message });
    } finally {
      setRunning(false);
    }
  }

  return (
    <>
      <div className="row">
        <button className="g" disabled={running} onClick={runSamples}>
          {running ? 'Проверяем примеры…' : 'Проверить на примерах'}
        </button>
      </div>
      <div aria-live="polite">
        {feedback?.results && <TestFeedback results={feedback.results} label="Пример" />}
        {feedback?.error && <p className="bad-t">{feedback.error}</p>}
      </div>
    </>
  );
}

function ProgrammingTask({ task, number, code, onChange, editable, review }) {
  return (
    <div className="q">
      <h3>{number}. {task.title}</h3>
      <p><Fmt text={task.prompt} /></p>
      <dl className="formats">
        <dt>Формат ввода</dt>
        <dd><Fmt text={task.input} /></dd>
        <dt>Формат вывода</dt>
        <dd><Fmt text={task.output} /></dd>
        <dt>Ограничения</dt>
        <dd><Fmt text={task.constraints} /></dd>
      </dl>
      <div className="examples">
        {task.samples.map((sample, i) => (
          <div key={i}>
            <h4>Пример {i + 1}</h4>
            <div>Ввод</div>
            <pre className="block">{sample.input}</pre>
            {sample.files && (
              Object.keys(sample.files).length ? (
                Object.entries(sample.files).map(([name, contents]) => (
                  <div key={name}>
                    <div>Содержимое файла <code>{name}</code></div>
                    <pre className="block">{contents}</pre>
                  </div>
                ))
              ) : <p>Файл отсутствует.</p>
            )}
            <div>Вывод</div>
            <pre className="block">{sample.output}</pre>
          </div>
        ))}
      </div>
      <PythonEditor title={task.title} value={code} onChange={onChange} readOnly={!editable} />
      {editable && <SampleCheck code={code} samples={task.samples} />}
      {review && (
        <section className="task-review">
          <p><b>{review.points} / {POINTS_PER_TASK} points</b> баллов за задачу</p>
          <TestFeedback results={review.feedback} label="Тест" />
          <h4>Эталонное решение</h4>
          <PythonBlock code={review.solution} />
        </section>
      )}
    </div>
  );
}

export default function Exam({ questions, tasks }) {
  const [attempt, setAttempt] = useState(null);
  const [choices, setChoices] = useState([]);
  const [code, setCode] = useState([]);
  const [remaining, setRemaining] = useState(DURATION / 1000);
  const [submission, setSubmission] = useState(null);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submitted = useRef(false);
  const resultRef = useRef(null);
  const total = questions.length + tasks.length;
  const maxPoints = questions.length + tasks.length * POINTS_PER_TASK;

  function start() {
    setChoices(questions.map(() => null));
    setCode(tasks.map(() => ''));
    setRemaining(DURATION / 1000);
    setAttempt({
      deadline: Date.now() + DURATION,
      order: questions.map(({ options }) => shuffledOptions(options)),
    });
  }

  const grade = useCallback(async (snapshot) => {
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snapshot.choices),
      });
      if (!response.ok) throw new Error('Не удалось отправить ответы');
      const review = await response.json();
      const programming = await Promise.all(review.tasks.map(async ({ solution, tests }, i) => {
        const feedback = await runCases(snapshot.code[i], tests);
        const points = feedback.filter(({ ok }) => ok).length;
        return { solution, feedback, points };
      }));
      setResult({
        answers: review.answers,
        multipleChoice: review.multipleChoice,
        programming,
        programmingPoints: programming.reduce((sum, task) => sum + task.points, 0),
      });
    } catch {
      setError('Не удалось проверить работу. Нажмите «Повторить проверку», чтобы отправить те же ответы ещё раз.');
    } finally {
      setBusy(false);
    }
  }, []);

  const finish = useCallback(() => {
    if (submitted.current) return;
    submitted.current = true;
    const snapshot = { choices, code };
    setSubmission(snapshot);
    void grade(snapshot);
  }, [choices, code, grade]);

  useEffect(() => {
    if (!attempt || submission) return;
    function tick() {
      const seconds = remainingSeconds(attempt.deadline);
      setRemaining(seconds);
      if (!seconds) finish();
    }
    const timer = setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    tick();
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [attempt, submission, finish]);

  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [result]);

  function reset() {
    if (!window.confirm('Сбросить все ответы и начать новую попытку?')) return;
    setAttempt(null);
    setSubmission(null);
    setResult(null);
    setError('');
    submitted.current = false;
    window.scrollTo({ top: 0 });
  }

  const editable = Boolean(attempt && !submission);
  const answered = choices.filter((choice) => choice !== null).length
    + code.filter((source) => source.trim()).length;
  const clock = [Math.floor(remaining / 60), remaining % 60]
    .map((unit) => String(unit).padStart(2, '0')).join(':');

  return (
    <main className="w">
      <h1>🐍 Информатика 1 · Подготовка к итоговому экзамену</h1>
      <p className="sub">{total} заданий · {maxPoints} баллов · 70 минут</p>

      {!attempt ? (
        <>
          <p>В первой части выберите один ответ на каждый вопрос. Во второй части напишите по одной программе на Python для каждой задачи. Таймер запустится, когда вы нажмёте «Начать тест». Когда время истечёт, ваши ответы будут отправлены автоматически.</p>
          <button onClick={start}>Начать тест</button>
        </>
      ) : (
        <>
          <div className="bar">
            <div role="progressbar" aria-label="Число выполненных заданий" aria-valuenow={answered} aria-valuemax={total}>
              <i style={{ width: `${(answered / total) * 100}%` }} />
            </div>
            <small className="bar-status">
              <span>Выполнено {answered} из {total}</span>
              <span>{submission ? 'Ответы отправлены' : <>Осталось времени <strong role="timer">{clock}</strong></>}</span>
            </small>
          </div>

          <h2>Часть 1. Вопросы с выбором ответа ({questions.length} баллов)</h2>
          {questions.map(({ prompt, code: snippet, options }, i) => (
            <fieldset className="q" key={i}>
              <legend className="sr-only">Вопрос {i + 1}. {prompt}</legend>
              <p><b>{i + 1}.</b> {prompt}</p>
              {snippet && <PythonBlock code={snippet} />}
              {attempt.order[i].map((option, position) => {
                const selected = choices[i] === option;
                const correct = result?.answers[i] === option;
                const className = correct ? 'ok' : result && selected ? 'bad' : '';
                return (
                  <label key={option} className={className}>
                    <input
                      type="radio"
                      name={`question-${i}`}
                      checked={selected}
                      disabled={!editable}
                      onChange={() => {
                        if (!submitted.current && Date.now() < attempt.deadline) {
                          setChoices((previous) => previous.map((value, index) => index === i ? option : value));
                        }
                      }}
                    />
                    {' '}<span>{'ABCD'[position]})</span>{options[option]}
                    {correct && <small className="answer-note"> · Правильный ответ</small>}
                  </label>
                );
              })}
            </fieldset>
          ))}

          <h2>Часть 2. Задачи по программированию ({tasks.length * POINTS_PER_TASK} баллов)</h2>
          <p className="sub">Считывайте данные с помощью input() и выводите результат с помощью print(). В каждой задаче пять зачётных тестов по одному баллу. Перед сдачей можно проверить программу на примерах.</p>
          {tasks.map((task, i) => (
            <ProgrammingTask
              key={task.title}
              task={task}
              number={questions.length + i + 1}
              code={code[i]}
              editable={editable}
              onChange={(value) => {
                if (!submitted.current && Date.now() < attempt.deadline) {
                  setCode((previous) => previous.map((source, index) => index === i ? value : source));
                }
              }}
              review={result?.programming[i]}
            />
          ))}

          <div className="row">
            {editable && <button onClick={finish}>Сдать тест</button>}
            {busy && <button disabled>Проверяем ответы…</button>}
            {error && <button onClick={() => grade(submission)}>Повторить проверку</button>}
            <button className="g" disabled={busy} onClick={reset}>Начать заново</button>
          </div>
          {error && <p role="alert" className="bad-t">{error}</p>}

          {result && (
            <section id="res" ref={resultRef} aria-label="Результаты теста" aria-live="polite">
              <b className="big">{result.multipleChoice + result.programmingPoints} / {maxPoints}</b> баллов
              <p className="sub">
                Вопросы с выбором ответа {result.multipleChoice}/{questions.length} · Программирование {result.programmingPoints}/{tasks.length * POINTS_PER_TASK}
              </p>
            </section>
          )}
        </>
      )}
    </main>
  );
}
