export function dfsSort(graph) {
  const visited = new Set();
  const inStack = new Set();
  const order = [];
  let hasCycle = false;

  function dfs(v) {
    if (hasCycle) return;
    inStack.add(v);
    visited.add(v);
    for (const { to } of graph.getNeighbors(v)) {
      if (inStack.has(to)) { hasCycle = true; return; }
      if (!visited.has(to)) dfs(to);
    }
    inStack.delete(v);
    order.push(v);
  }

  for (const v of graph.getVertices()) {
    if (!visited.has(v)) dfs(v);
  }

  order.reverse();
  return { order: hasCycle ? [] : order, isValid: !hasCycle, hasCycle };
}
