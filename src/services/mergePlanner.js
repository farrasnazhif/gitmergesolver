import { parseRepository } from '../graph/parser.js';
import { kahnSort } from '../algorithms/kahn.js';
import { dfsSort } from '../algorithms/dfs.js';
import { measureTime } from '../utils/timer.js';

export class MergePlanner {
  constructor() {
    this.graph = null;
    this.kahnResult = null;
    this.dfsResult = null;
  }

  loadRepository(jsonData) {
    this.graph = parseRepository(jsonData);
  }

  runKahn() {
    const { result, timeMs } = measureTime(() => kahnSort(this.graph));
    this.kahnResult = { ...result, timeMs };
    return this.kahnResult;
  }

  runDFS() {
    const { result, timeMs } = measureTime(() => dfsSort(this.graph));
    this.dfsResult = { ...result, timeMs };
    return this.dfsResult;
  }

  compare() {
    if (!this.kahnResult) this.runKahn();
    if (!this.dfsResult) this.runDFS();
    return {
      kahn: this.kahnResult,
      dfs: this.dfsResult,
      sameOrder: JSON.stringify(this.kahnResult.order) === JSON.stringify(this.dfsResult.order)
    };
  }

  getConflictSummary() {
    const scores = new Map();
    for (const v of this.graph.getVertices()) scores.set(v, 0);
    for (const v of this.graph.getVertices()) {
      for (const { to, weight } of this.graph.getNeighbors(v)) {
        scores.set(to, scores.get(to) + weight);
      }
    }
    return Object.fromEntries(scores);
  }
}
