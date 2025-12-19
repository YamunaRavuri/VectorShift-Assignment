import React from 'react';
import NodeBase from './NodeBase';

export default function LLMNode({ data = {}, selected }) {
  const onChange = (patch) => {
    if (data.onChange) data.onChange(patch);
  };

  return (
    <NodeBase
      data={data}
      selected={selected}
      type="llm"
      title="LLM"
      icon="🧠"
      color="#7a24ff"
      borderColor="#653ba6"
      inputs={[
        { id: 'prompt', label: 'prompt', color: '#c69bff' },
        { id: 'system', label: 'system', color: '#c69bff' },
      ]}
      outputs={[{ id: 'response', label: 'response', color: '#c69bff' }]}
      footer={<div>Model: {data.model ?? 'gpt-4o-mini'}</div>}
    >
      <label className="vs-label">Temperature</label>
      <input
        className="vs-input"
        type="number"
        step="0.1"
        min="0"
        max="2"
        value={data.temperature ?? 0.7}
        onChange={(e) => onChange({ temperature: Number(e.target.value) })}
      />
    </NodeBase>
  );
}
