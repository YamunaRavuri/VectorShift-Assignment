import React, { useCallback } from 'react';
import ReactFlow, { Background, Controls, useNodesState, useEdgesState } from 'reactflow';
import { nodeTypes } from './nodeTypes';
import Toolbar from './toolbar';
import { submitPipeline } from './submit';
import 'reactflow/dist/style.css';
import './index.css';

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState([
    { id: 'n1', type: 'input', position: { x: 100, y: 100 }, data: { value: 'Yamuna' } },
    { id: 'n2', type: 'text', position: { x: 380, y: 100 }, data: { text: 'Hi {{name}}' } },
    { id: 'n3', type: 'output', position: { x: 680, y: 120 }, data: {} },
  ]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([
    { id: 'e1', source: 'n1', target: 'n2', sourceHandle: 'value', targetHandle: 'var:name' },
    { id: 'e2', source: 'n2', target: 'n3', sourceHandle: 'text', targetHandle: 'value' },
  ]);

  const onConnect = useCallback((connection) => {
    setEdges((eds) => [...eds, { ...connection, id: `${connection.source}-${connection.target}-${Date.now()}` }]);
  }, [setEdges]);

  // create per-node onChange handlers so nodes can update their own `data` (e.g. InputNode)
  const createDataOnChange = useCallback(
    (id) => ({ value, text, variables, resolved } = {}) => {
      setNodes((prev) =>
        prev.map((n) => {
          if (n.id !== id) return n;
          const newData = { ...(n.data || {}) };
          if (value !== undefined) newData.value = value;
          if (text !== undefined) newData.text = text;
          if (variables !== undefined) newData.variables = variables;
          if (resolved !== undefined) newData.rendered = resolved;
          return { ...n, data: newData };
        })
      );
    },
    [setNodes]
  );

  const handleSubmit = async (nodesArg, edgesArg) => {
    try {
      const result = await submitPipeline({ nodes: nodesArg, edges: edgesArg });
      const updated = result?.updated ?? result;
      const parseInfo = result?.parseInfo ?? null;
      if (Array.isArray(updated)) setNodes(updated);
      if (parseInfo) {
        alert(
          `Pipeline parsed:\n\nNodes: ${parseInfo.num_nodes}\nEdges: ${parseInfo.num_edges}\nIs DAG: ${parseInfo.is_dag ? 'Yes ✅' : 'No ❌'}`
        );
      }
    } catch (err) {
      console.warn('submit failed', err);
    }
  };

  return (
    <>
      <Toolbar nodes={nodes} edges={edges} onSubmit={handleSubmit} />
      <div style={{ width: '100%', height: 'calc(100vh - 56px)' }}>
        <ReactFlow
          nodes={nodes.map((n) => {
            const nodeMap = new Map(nodes.map((x) => [x.id, x]));
            const baseData = { ...(n.data || {}) };
            if (n.type === 'input' || n.type === 'text') baseData.onChange = createDataOnChange(n.id);
            if (n.type === 'text') {
              const inEdges = edges.filter((e) => e.target === n.id);
              const inputsMap = {};
              inEdges.forEach((e) => {
                if (!e.targetHandle) return;
                if (e.targetHandle.startsWith('var:')) {
                  const varKey = e.targetHandle;
                  const src = nodeMap.get(e.source);
                  let val = '';
                  if (src) {
                    if (src.type === 'input') val = src.data?.value ?? '';
                    else if (src.type === 'text') val = src.data?.rendered ?? src.data?.text ?? '';
                    else val = src.data?.value ?? '';
                  }
                  inputsMap[varKey] = val;
                }
              });
              baseData.inputs = inputsMap;
            }
            return { ...n, data: baseData };
          })}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </>
  );
}
