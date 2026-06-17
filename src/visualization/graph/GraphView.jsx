import styles from './GraphView.module.css';

function getColor(score) {
  if (score >= 1) return '#e74c3c';
  if (score >= 0.5) return '#f39c12';
  return '#27ae60';
}

export function GraphView({ graph, conflictScores }) {
  if (!graph) return null;

  const vertices = graph.getVertices();
  const inDegrees = graph.getInDegrees();

  // Compute layers via topological order (BFS by in-degree)
  const layers = [];
  const layerMap = new Map();
  const remaining = new Map(inDegrees);

  while (layerMap.size < vertices.length) {
    const layer = [];
    for (const [v, deg] of remaining) {
      if (deg === 0 && !layerMap.has(v)) layer.push(v);
    }
    if (layer.length === 0) break;
    layer.forEach(v => {
      layerMap.set(v, layers.length);
      remaining.delete(v);
    });
    // Decrease in-degrees
    for (const v of layer) {
      for (const { to } of graph.getNeighbors(v)) {
        if (remaining.has(to)) remaining.set(to, remaining.get(to) - 1);
      }
    }
    layers.push(layer);
  }

  const layerGap = 140;
  const nodeGap = 120;
  const padding = 60;
  const width = Math.max(400, layers.length * layerGap + padding * 2);
  const maxPerLayer = Math.max(...layers.map(l => l.length));
  const height = Math.max(200, maxPerLayer * nodeGap + padding * 2);

  // Position nodes
  const positions = new Map();
  layers.forEach((layer, li) => {
    const x = padding + li * layerGap;
    layer.forEach((v, vi) => {
      const y = padding + vi * nodeGap + (maxPerLayer - layer.length) * nodeGap / 2;
      positions.set(v, { x, y });
    });
  });

  // Collect edges
  const edges = [];
  for (const v of vertices) {
    for (const { to } of graph.getNeighbors(v)) {
      if (positions.has(v) && positions.has(to)) {
        edges.push({ from: v, to });
      }
    }
  }

  return (
    <div className={styles.container}>
      <svg width={width} height={height} className={styles.svg}>
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#555" />
          </marker>
        </defs>
        {edges.map((e, i) => {
          const from = positions.get(e.from);
          const to = positions.get(e.to);
          return (
            <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y}
              stroke="#555" strokeWidth="2" markerEnd="url(#arrow)" />
          );
        })}
        {vertices.map(v => {
          const pos = positions.get(v);
          if (!pos) return null;
          const score = conflictScores?.[v] || 0;
          return (
            <g key={v}>
              <circle cx={pos.x} cy={pos.y} r="24" fill={getColor(score)} stroke="#333" strokeWidth="2" />
              <text x={pos.x} y={pos.y + 36} textAnchor="middle" className={styles.label}>{v}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
