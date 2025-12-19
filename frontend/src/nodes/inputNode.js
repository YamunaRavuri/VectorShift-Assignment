import React from 'react';
import NodeBase from './NodeBase';

export default function InputNode({ data = {}, selected }) {
  const onChange = (value) => {
    if (data.onChange) data.onChange({ value });
  };

  return (
    <NodeBase
      data={data}
      selected={selected}
      type="input"
      title="Input"
      icon="⬅️"
      color="#2442ff"
      borderColor="#3b53a6"
      inputs={[]}
      outputs={[{ id: 'value', label: 'value', color: '#6cc0ff' }]}
    >
      <label className="vs-label">Initial value</label>
      <input
        className="vs-input"
        value={data.value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter text or number"
      />
    </NodeBase>
  );
}
