import { Graph } from './graph.js';

export function parseRepository(repoData) {
  const graph = new Graph();
  const { branches, dependencies } = repoData;

  for (const b of branches) graph.addVertex(b.name);

  const branchMap = new Map(branches.map(b => [b.name, b]));

  for (const dep of dependencies) {
    const from = branchMap.get(dep.from);
    const to = branchMap.get(dep.to);
    if (!from || !to) continue;

    const filesFrom = new Set(from.modifiedFiles || []);
    const filesTo = new Set(to.modifiedFiles || []);
    const F = [...filesFrom].filter(f => filesTo.has(f)).length;

    const L = dep.overlappingLines || 0;
    const D = from.developer && from.developer === to.developer ? 1 : 0;

    const weight = 0.5 * F + 0.3 * L + 0.2 * D;
    graph.addEdge(dep.from, dep.to, weight);
  }

  return graph;
}
