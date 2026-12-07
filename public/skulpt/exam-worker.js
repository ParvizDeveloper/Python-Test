importScripts('skulpt.min.js', 'skulpt-stdlib.js');

const Python = self.Sk;
const stdlib = Python.builtinFiles.files;
const normalize = (output) => output.replace(/\r\n/g, '\n').replace(/\n$/, '');

async function runCase(code, { input, output, files = {}, check }) {
  const lines = input.split('\n');
  let lineIndex = 0;
  let printed = '';

  Python.configure({
    __future__: Python.python3,
    execLimit: 1000,
    yieldLimit: 50,
    timeoutMsg: () => 'Превышено время выполнения программы.',
    inputfun: () => {
      if (lineIndex >= lines.length) throw new Python.builtin.EOFError('Входные данные закончились');
      return lines[lineIndex++];
    },
    inputfunTakesPrompt: false,
    output: (text) => {
      printed += text;
      if (printed.length > 4000) throw new Python.builtin.RuntimeError('Превышен допустимый объём вывода');
    },
    read: (name) => {
      if (Object.hasOwn(files, name)) return files[name];
      if (Object.hasOwn(stdlib, name)) return stdlib[name];
      throw new Python.builtin.IOError('Файл не найден: ' + name);
    },
    fileopen: (file) => {
      if (Object.hasOwn(files, file.name) && file.data$ && !file.data$.endsWith('\n')) {
        // Skulpt drops the last line of an input file when it has no trailing newline.
        file.lineList.push(file.data$.split('\n').pop());
      }
    },
  });

  delete Python.builtins.jseval;

  try {
    const module = await Python.misceval.asyncToPromise(() => (
      Python.importMainWithBody('<submission>', false, code, true)
    ));
    if (normalize(printed) !== output) {
      return { ok: false, detail: `Ожидалось ${JSON.stringify(output)}, получено ${JSON.stringify(normalize(printed))}.` };
    }
    if (check) {
      const fn = module.$d.delivery_cost;
      if (!fn) return { ok: false, detail: 'Определите функцию delivery_cost(weight, express).' };
      const previousOutput = printed;
      const args = check.args.map((value) => new Python.builtin.int_(value));
      const value = await Python.misceval.asyncToPromise(() => Python.misceval.callsimOrSuspendArray(fn, args));
      if (value?.ob$type !== Python.builtin.int_ || value.v !== check.returns || printed !== previousOutput) {
        return { ok: false, detail: 'Функция delivery_cost должна возвращать правильное целое число и ничего не выводить.' };
      }
    }
    return { ok: true, detail: 'Пройден' };
  } catch (error) {
    return { ok: false, detail: String(error).split('\n')[0] };
  }
}

self.onmessage = async ({ data: { code, cases } }) => {
  for (const test of cases) {
    self.postMessage(await runCase(code, test));
  }
};
