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
          {running ? 'Running examples…' : 'Run examples'}
        </button>
      </div>
      <div aria-live="polite">
        {feedback?.results && <TestFeedback results={feedback.results} label="Example" />}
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
        <dt>Input Format</dt>
        <dd><Fmt text={task.input} /></dd>
        <dt>Output Format</dt>
        <dd><Fmt text={task.output} /></dd>
        <dt>Constraints</dt>
        <dd><Fmt text={task.constraints} /></dd>
      </dl>
      <div className="examples">
        {task.samples.map((sample, i) => (
          <div key={i}>
            <h4>Example {i + 1}</h4>
            <div>Input</div>
            <pre className="block">{sample.input}</pre>
            {sample.files && (
              Object.keys(sample.files).length ? (
                Object.entries(sample.files).map(([name, contents]) => (
                  <div key={name}>
                    <div>Contents of <code>{name}</code></div>
                    <pre className="block">{contents}</pre>
                  </div>
                ))
              ) : <p>No file is provided.</p>
            )}
            <div>Output</div>
            <pre className="block">{sample.output}</pre>
          </div>
        ))}
      </div>
      <PythonEditor title={task.title} value={code} onChange={onChange} readOnly={!editable} />
      {editable && <SampleCheck code={code} samples={task.samples} />}
      {review && (
        <section className="task-review">
          <p><b>{review.points} / {POINTS_PER_TASK} points</b></p>
          <TestFeedback results={review.feedback} label="Test" />
          <h4>Reference solution</h4>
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
      if (!response.ok) throw new Error('Submission failed');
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
      setError('The exam could not be graded. Retry grading to submit the same answers.');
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
    if (!window.confirm('Reset all answers and start a new attempt?')) return;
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
      <h1>🐍 Computer Science 1 · Final Exam Practice</h1>
      <p className="sub">{total} questions · {maxPoints} points · 70 minutes</p>

      {!attempt ? (
        <>
          <p>Choose one answer for each multiple-choice question and write a Python program for each programming task. The timer starts when you select Start exam. At zero, your current answers are submitted automatically.</p>
          <button onClick={start}>Start exam</button>
        </>
      ) : (
        <>
          <div className="bar">
            <div role="progressbar" aria-label="Questions answered" aria-valuenow={answered} aria-valuemax={total}>
              <i style={{ width: `${(answered / total) * 100}%` }} />
            </div>
            <small className="bar-status">
              <span>Answered {answered} of {total}</span>
              <span>{submission ? 'Attempt submitted' : <>Time remaining <strong role="timer">{clock}</strong></>}</span>
            </small>
          </div>

          <h2>Part 1 — Multiple Choice ({questions.length} points)</h2>
          {questions.map(({ prompt, code: snippet, options }, i) => (
            <fieldset className="q" key={i}>
              <legend className="sr-only">Question {i + 1}. {prompt}</legend>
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
                    {correct && <small className="answer-note"> · Correct answer</small>}
                  </label>
                );
              })}
            </fieldset>
          ))}

          <h2>Part 2 — Programming Tasks ({tasks.length * POINTS_PER_TASK} points)</h2>
          <p className="sub">Read standard input with input() and write output with print(). Each task has five graded tests worth one point each. Run the examples to check your program before submitting.</p>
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
            {editable && <button onClick={finish}>Submit exam</button>}
            {busy && <button disabled>Grading…</button>}
            {error && <button onClick={() => grade(submission)}>Retry grading</button>}
            <button className="g" disabled={busy} onClick={reset}>Start over</button>
          </div>
          {error && <p role="alert" className="bad-t">{error}</p>}

          {result && (
            <section id="res" ref={resultRef} aria-label="Exam results" aria-live="polite">
              <b className="big">{result.multipleChoice + result.programmingPoints} / {maxPoints}</b> points
              <p className="sub">
                Multiple Choice {result.multipleChoice}/{questions.length} · Programming {result.programmingPoints}/{tasks.length * POINTS_PER_TASK}
              </p>
            </section>
          )}
        </>
      )}
    </main>
  );
}
