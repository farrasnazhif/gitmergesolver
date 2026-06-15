import styles from './AlgorithmComparison.module.css';

export function AlgorithmComparison({ kahn, dfs, conflictScores }) {
  if (!kahn || !dfs) return null;

  const totalScore = conflictScores ? Object.values(conflictScores).reduce((a, b) => a + b, 0) : 0;

  const rows = [
    { label: 'Algorithm', kahn: "Kahn's (BFS)", dfs: 'DFS' },
    { label: 'Runtime (ms)', kahn: kahn.timeMs.toFixed(3), dfs: dfs.timeMs.toFixed(3) },
    { label: 'Conflict Score', kahn: totalScore.toFixed(2), dfs: totalScore.toFixed(2) },
    { label: 'Valid (no cycle)', kahn: kahn.isValid ? '✓' : '✗', dfs: dfs.isValid ? '✓' : '✗' },
  ];

  return (
    <table className={styles.table}>
      <thead>
        <tr><th>Metric</th><th>Kahn&apos;s</th><th>DFS</th></tr>
      </thead>
      <tbody>
        {rows.map(r => (
          <tr key={r.label}>
            <td>{r.label}</td><td>{r.kahn}</td><td>{r.dfs}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
