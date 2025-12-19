const VAR_REGEX = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;

export async function submitPipeline({ nodes = [], edges = [] } = {}) {
  // compute pipeline locally: support Input -> Text -> Output simple flows
  const nodeMap = new Map(nodes.map((n) => [n.id, { ...n, data: { ...(n.data || {}) } }]));

  const incoming = new Map();
  const outgoing = new Map();
  for (const e of edges) {
    incoming.set(e.target, (incoming.get(e.target) || []).concat(e));
    outgoing.set(e.source, (outgoing.get(e.source) || []).concat(e));
  }

  // render text nodes by collecting any incoming var: edges from inputs
  for (const node of nodeMap.values()) {
    if (node.type === 'text') {
      const template = node.data?.text ?? '';
      const vars = {};
      const inEdges = incoming.get(node.id) || [];
      for (const e of inEdges) {
        if (!e.targetHandle) continue;
        if (e.targetHandle.startsWith('var:')) {
          const varName = e.targetHandle.slice('var:'.length);
          const source = nodeMap.get(e.source);
          let val = '';
          if (source) {
            if (source.type === 'input') val = source.data?.value ?? '';
            else if (source.type === 'text') val = source.data?.rendered ?? source.data?.text ?? '';
            else val = source.data?.value ?? '';
          }
          vars[varName] = val;
        }
      }
      const rendered = template.replace(VAR_REGEX, (m, name) => (vars[name] !== undefined ? String(vars[name]) : ''));
      node.data.rendered = rendered;
    }
  }

  // propagate to output nodes
  for (const e of edges) {
    const source = nodeMap.get(e.source);
    const target = nodeMap.get(e.target);
    if (!source || !target) continue;
    if (source.type === 'text' && e.sourceHandle === 'text' && e.targetHandle === 'value') {
      const rendered = source.data?.rendered ?? source.data?.text ?? '';
      target.data = { ...target.data, value: rendered };
    }
    if (source.type === 'input' && e.sourceHandle === 'value' && e.targetHandle === 'value') {
      const val = source.data?.value ?? '';
      target.data = { ...target.data, value: val };
    }
  }

  const updated = nodes.map((n) => {
    const maybe = nodeMap.get(n.id);
    return maybe ? { ...maybe } : { ...n };
  });

  // attempt to call backend parse endpoint -- capture parse info if available
  let parseInfo = null;
  try {
    const res = await fetch('http://127.0.0.1:8000/pipelines/parse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nodes, edges }),
    });
    if (res.ok) {
      const data = await res.json();
      parseInfo = {
        num_nodes: data.num_nodes,
        num_edges: data.num_edges,
        is_dag: data.is_dag,
      };
    } else {
      console.warn('Backend parse returned non-OK:', res.status);
    }
  } catch (err) {
    console.warn('Backend parse failed (optional):', err.message);
  }

  return { updated, parseInfo };
}
