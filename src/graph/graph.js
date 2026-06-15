export class Graph {
  constructor() {
    this.adjacencyList = new Map();
    this.vertices = new Set();
  }

  addVertex(v) {
    this.vertices.add(v);
    if (!this.adjacencyList.has(v)) this.adjacencyList.set(v, []);
  }

  addEdge(from, to, weight = 1) {
    this.addVertex(from);
    this.addVertex(to);
    this.adjacencyList.get(from).push({ to, weight });
  }

  getNeighbors(v) {
    return this.adjacencyList.get(v) || [];
  }

  getInDegrees() {
    const inDegrees = new Map();
    for (const v of this.vertices) inDegrees.set(v, 0);
    for (const [, edges] of this.adjacencyList) {
      for (const { to } of edges) {
        inDegrees.set(to, (inDegrees.get(to) || 0) + 1);
      }
    }
    return inDegrees;
  }

  getVertices() {
    return [...this.vertices];
  }
}
