import React from 'react';
import NodeBase from './NodeBase';

export default function TransformNode({ data = {}, selected }) {
  const onChange = (rule) => {
    if (data.onChange) data.onChange({ rule });
  };

  return (
    <NodeBase
      data={data}
      selected={selected}
      type="transform"
      title="Transform"
      icon="🔧"
      color="#00a884"
      borderColor="#0b6d5a"
      inputs={[{ id: 'input', label: 'input', color: '#7ff4da' }]}
      outputs={[{ id: 'output', label: 'output', color: '#7ff4da' }]}
    >
      <label className="vs-label">Rule (JS)</label>
      <input
        className="vs-input"
        value={data.rule ?? 'x => x'}
        onChange={(e) => onChange(e.target.value)}
      />
    </NodeBase>
  );
}
