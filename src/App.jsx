import { useState, useMemo } from "react";
import styles from "./App.module.css";
import { MergePlanner } from "./services/mergePlanner.js";
import { runBenchmark } from "./benchmark/benchmark.js";
import { GraphView } from "./visualization/graph/GraphView.jsx";
import { MergeOrder } from "./visualization/merge-order/MergeOrder.jsx";
import { ConflictSummary } from "./visualization/conflict-summary/ConflictSummary.jsx";
import { AlgorithmComparison } from "./visualization/algorithm-comparison/AlgorithmComparison.jsx";
import { BenchmarkChart } from "./visualization/benchmark-chart/BenchmarkChart.jsx";

const sampleRepo = {
  branches: [
    { name: "main", modifiedFiles: ["README.md"], developer: "alice" },
    {
      name: "feature-auth",
      modifiedFiles: ["auth.js", "middleware.js"],
      developer: "bob",
    },
    {
      name: "feature-login",
      modifiedFiles: ["auth.js", "login.js"],
      developer: "bob",
    },
    {
      name: "feature-profile",
      modifiedFiles: ["profile.js", "middleware.js"],
      developer: "charlie",
    },
  ],
  dependencies: [
    { from: "main", to: "feature-auth", overlappingLines: 0 },
    { from: "feature-auth", to: "feature-login", overlappingLines: 2 },
    { from: "main", to: "feature-profile", overlappingLines: 0 },
    { from: "feature-auth", to: "feature-profile", overlappingLines: 1 },
  ],
};

export default function App() {
  const [benchmarkResults, setBenchmarkResults] = useState(null);
  const [benchmarkRunning, setBenchmarkRunning] = useState(false);

  const { planner, kahn, dfs, conflictScores, graph } = useMemo(() => {
    const p = new MergePlanner();
    p.loadRepository(sampleRepo);
    const k = p.runKahn();
    const d = p.runDFS();
    const scores = p.getConflictSummary();
    return {
      planner: p,
      kahn: k,
      dfs: d,
      conflictScores: scores,
      graph: p.graph,
    };
  }, []);

  const handleBenchmark = () => {
    setBenchmarkRunning(true);
    setTimeout(() => {
      const results = runBenchmark([10, 50, 100, 500, 1000]);
      setBenchmarkResults(results);
      setBenchmarkRunning(false);
    }, 0);
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>GitMergeSolver</h1>
        <p className={styles.subtitle}>
          Dependency Graph Analysis &amp; Merge Order Optimization
        </p>
      </header>

      <main className={styles.main}>
        <section className={styles.section}>
          <h2>Graph Visualization</h2>
          <p className={styles.desc}>
            Branch dependencies shown as a directed graph. Arrows indicate merge
            prerequisites (e.g. main → feature-auth means auth depends on main).
            Node colors reflect conflict level:{" "}
            <span style={{ color: "#27ae60" }}>●</span> Low,{" "}
            <span style={{ color: "#f39c12" }}>●</span> Medium,{" "}
            <span style={{ color: "#e74c3c" }}>●</span> High.
          </p>
          <GraphView graph={graph} conflictScores={conflictScores} />
        </section>

        <section className={styles.section}>
          <h2>Merge Order</h2>
          <p className={styles.desc}>
            The recommended sequence to merge branches into main. Both
            algorithms respect all dependency constraints — branches are never
            merged before their prerequisites. Different algorithms may produce
            different valid orderings.
          </p>
          <MergeOrder order={kahn.order} algorithm="Kahn's (BFS)" />
          <MergeOrder order={dfs.order} algorithm="DFS" />
        </section>

        <section className={styles.section}>
          <h2>Conflict Summary</h2>
          <p className={styles.desc}>
            Estimated merge conflict score per branch, calculated from
            overlapping modified files (×0.5), overlapping lines (×0.3), and
            developer overlap (×0.2). Higher scores indicate more potential
            conflicts when merging that branch.
          </p>
          <ConflictSummary scores={conflictScores} />
        </section>

        <section className={styles.section}>
          <h2>Algorithm Comparison</h2>
          <p className={styles.desc}>
            Side-by-side performance comparison of both algorithms on the same
            repository. Kahn's uses a queue (BFS), DFS uses recursion. Both
            guarantee valid orderings with O(V+E) complexity, but may differ in
            speed and memory usage.
          </p>
          <AlgorithmComparison
            kahn={kahn}
            dfs={dfs}
            conflictScores={conflictScores}
          />
        </section>

        <section className={styles.section}>
          <h2>Benchmark</h2>
          <p className={styles.desc}>
            Generates synthetic repositories of increasing sizes and measures
            execution time for both algorithms. Demonstrates how performance
            scales with repository complexity.
          </p>
          <button
            className={styles.button}
            onClick={handleBenchmark}
            disabled={benchmarkRunning}
          >
            {benchmarkRunning ? "Running..." : "Run Benchmark"}
          </button>
          {benchmarkResults && <BenchmarkChart results={benchmarkResults} />}
        </section>
      </main>
    </div>
  );
}
