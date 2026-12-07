import { useRef } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';

function PythonCode({ code }) {
  return <code dangerouslySetInnerHTML={{ __html: Prism.highlight(code, Prism.languages.python, 'python') }} />;
}

export function PythonBlock({ code }) {
  return <pre className="block"><PythonCode code={code} /></pre>;
}

export function PythonEditor({ title, value, onChange, readOnly }) {
  const backdrop = useRef(null);

  function syncScroll({ currentTarget }) {
    backdrop.current.scrollTop = currentTarget.scrollTop;
    backdrop.current.scrollLeft = currentTarget.scrollLeft;
  }

  function indent(event) {
    if (event.key !== 'Tab' || event.shiftKey || readOnly) return;
    event.preventDefault();
    const field = event.currentTarget;
    field.setRangeText('    ', field.selectionStart, field.selectionEnd, 'end');
    onChange(field.value);
  }

  return (
    <div className="editor">
      <pre ref={backdrop} aria-hidden="true"><PythonCode code={value + '\n'} /></pre>
      <textarea
        aria-label={`Код на Python для задачи «${title}»`}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        wrap="off"
        value={value}
        readOnly={readOnly}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={indent}
        onScroll={syncScroll}
      />
    </div>
  );
}
