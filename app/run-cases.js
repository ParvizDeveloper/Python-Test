export function runCases(code, cases) {
  if (!code.trim()) {
    return Promise.resolve(cases.map(() => ({ ok: false, detail: 'Код не введён.' })));
  }

  return new Promise((resolve, reject) => {
    let worker;
    let timer;
    const results = [];

    function complete(detail) {
      clearTimeout(timer);
      worker?.terminate();
      while (results.length < cases.length) results.push({ ok: false, detail });
      resolve(results);
    }

    function unavailable() {
      clearTimeout(timer);
      worker?.terminate();
      reject(new Error('Не удалось запустить проверку кода на Python.'));
    }

    try {
      worker = new Worker('/skulpt/exam-worker.js');
      timer = setTimeout(() => complete('Превышено время выполнения программы.'), 10000);
      worker.onmessage = ({ data }) => {
        results.push(data);
        if (results.length === cases.length) complete();
      };
      worker.onerror = unavailable;
      worker.postMessage({ code, cases });
    } catch {
      unavailable();
    }
  });
}
