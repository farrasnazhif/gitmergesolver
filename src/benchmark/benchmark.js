import { generateRepository } from './generator.js';
import { parseRepository } from '../graph/parser.js';
import { kahnSort } from '../algorithms/kahn.js';
import { dfsSort } from '../algorithms/dfs.js';
import { measureTime } from '../utils/timer.js';
import { getMemoryUsage } from '../utils/memory.js';

export function runBenchmark(sizes = [100, 500, 1000, 5000, 10000]) {
  return sizes.map(size => {
    const repoData = generateRepository(size);
    const graph = parseRepository(repoData);

    const memBefore = getMemoryUsage();
    const kahn = measureTime(() => kahnSort(graph));
    const dfs = measureTime(() => dfsSort(graph));
    const memAfter = getMemoryUsage();

    return {
      size,
      kahn: { timeMs: kahn.timeMs, result: kahn.result },
      dfs: { timeMs: dfs.timeMs, result: dfs.result },
      memoryMB: memAfter - memBefore
    };
  });
}
