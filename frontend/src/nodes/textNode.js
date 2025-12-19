import React, { useEffect, useMemo, useRef, useState } from 'react';
import NodeBase from './NodeBase';

const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
const VAR_REGEX = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;

export default function TextNode({ data = {}, selected }) {
  const [text, setText] = useState(data.text || '');
  const [vars, setVars] = useState([]);
  const [size, setSize] = useState({ width: 260, height: 120 });
  const textareaRef = useRef(null);

  const onChange = data?.onChange;
  const inputs = data?.inputs;

  useEffect(() => {
    const found = new Set();
    for (const m of text.matchAll(VAR_REGEX)) {
      const name = m[1];
      if (IDENTIFIER.test(name)) found.add(name);
    }
    const variables = [...found];
    setVars(variables);

    if (typeof onChange === 'function') {
      let resolved = text;
      for (const v of variables) {
        const inputVal = inputs?.[`var:${v}`] ?? '';
        resolved = resolved.replace(new RegExp(`\\{\\{\\s*${v}\\s*\\}\\}`, 'g'), inputVal);
      }
      onChange({ text, variables, resolved });
    }
  }, [text, onChange, inputs]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = Math.min(280, Math.max(100, el.scrollHeight + 10));
    el.style.height = `${nextHeight}px`;

    const lines = text.split('\n');
    const longest = lines.reduce((acc, l) => Math.max(acc, l.length), 0);
    const nextWidth = Math.min(420, Math.max(240, 12 * Math.log(longest + 2) * 8));
    setSize({ width: nextWidth, height: nextHeight + 80 });
  }, [text]);

  useEffect(() => {
    if (data?.text !== undefined && data.text !== text) setText(data.text || '');
  }, [data?.text]);

  const inputHandles = useMemo(
    () => vars.map((v) => ({ id: `var:${v}`, label: v, color: '#79c2ff' })),
    [vars]
  );

  return (
    <div style={{ width: size.width }}>
      <NodeBase
        data={data}
        selected={selected}
        type="text"
        title="Text"
        icon="✍️"
        color="#2e3a59"
        borderColor="#4f5d75"
        inputs={inputHandles}
        outputs={[{ id: 'text', label: 'text', color: '#79c2ff' }]}
        footer={<div>{vars.length ? `Variables: ${vars.join(', ')}` : 'No variables detected'}</div>}
      >
        <label className="vs-label">Content</label>
        <textarea
          ref={textareaRef}
          className="vs-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type here. Use {{variable}} to add inputs."
          style={{ minHeight: 80 }}
        />
      </NodeBase>
    </div>
  );
}
