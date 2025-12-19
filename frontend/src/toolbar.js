import React from 'react';
import './index.css';

export default function Toolbar({ nodes, edges, onSubmit }) {
  return (
    <div className="app-toolbar">
      <button className="vs-button" onClick={() => onSubmit && onSubmit(nodes, edges)}>
        Submit Pipeline
      </button>
    </div>
  );
}
