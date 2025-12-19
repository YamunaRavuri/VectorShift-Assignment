import React from 'react';
import NodeBase from './NodeBase';

export default function OutputNode({ data = {}, selected }) {
  return (
    <NodeBase
      data={data}
      selected={selected}
      type="output"
      title="Output"
      icon="➡️"
      color="#ff7a24"
      borderColor="#a65b3b"
      inputs={[{ id: 'text', label: 'text', color: '#ffa86c' }]} // listen for "text"
      outputs={[]}
    >
      <label className="vs-label">Result</label>
      <div
        style={{
          background: '#0d1128',
          border: '1px solid #2a3352',
          borderRadius: 8,
          padding: 8,
        }}
      >
        {String(data.value ?? data.inputs?.text ?? '')}
      </div>
    </NodeBase>
  );
}
