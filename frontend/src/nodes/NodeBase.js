import React, { useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import './nodeStyles.css';

const HandleDot = ({ id, type, position, label, color = '#777' }) => (
  <>
    <Handle type={type} position={position} id={id} style={{ background: color, width: 10, height: 10 }} />
    {label ? <div className={`handle-label handle-label-${position === Position.Left ? 'left' : 'right'}`}>{label}</div> : null}
  </>
);

export default function NodeBase({
  data = {},
  selected = false,
  type = 'generic',
  title = 'Node',
  icon = null,
  color = '#2E3A59',
  borderColor = '#4F5D75',
  inputs = [],
  outputs = [],
  children,
  footer,
}) {
  const headerStyle = useMemo(
    () => ({
      background: color,
      color: '#fff',
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      padding: '8px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontWeight: 600,
      letterSpacing: 0.2,
    }),
    [color]
  );

  const containerClasses = `vs-node ${selected ? 'vs-node--selected' : ''}`;

  return (
    <div className={containerClasses} style={{ borderColor }}>
      <div style={headerStyle}>
        {icon ? <span className="node-icon">{icon}</span> : null}
        <span>{title}</span>
      </div>

      <div className="vs-node-body">
        {children}
      </div>

      {footer ? <div className="vs-node-footer">{footer}</div> : null}

      {inputs.map((h) => (
        <HandleDot
          key={`in-${h.id}`}
          id={h.id}
          type="target"
          position={Position.Left}
          label={h.label}
          color={h.color}
        />
      ))}

      {outputs.map((h) => (
        <HandleDot
          key={`out-${h.id}`}
          id={h.id}
          type="source"
          position={Position.Right}
          label={h.label}
          color={h.color}
        />
      ))}
    </div>
  );
}
