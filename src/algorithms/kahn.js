export function kahnSort(graph) {
  const inDegrees = graph.getInDegrees();
  const queue = [];
  const order = [];

  for (const [v, deg] of inDegrees) {
    if (deg === 0) queue.push(v);
  }

  while (queue.length > 0) {
    const v = queue.shift();
    order.push(v);
    for (const { to } of graph.getNeighbors(v)) {
      inDegrees.set(to, inDegrees.get(to) - 1);
      if (inDegrees.get(to) === 0) queue.push(to);
    }
  }

  const isValid = order.length === graph.vertices.size;
  return { order, isValid, hasCycle: !isValid };
}
