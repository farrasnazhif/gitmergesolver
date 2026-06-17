import styles from './ConflictSummary.module.css';

function getLevel(score) {
  if (score >= 1) return { label: 'High', cls: 'high' };
  if (score >= 0.5) return { label: 'Medium', cls: 'medium' };
  return { label: 'Low', cls: 'low' };
}

export function ConflictSummary({ scores }) {
  if (!scores) return null;
  const entries = Object.entries(scores);

  return (
    <table className={styles.table}>
      <thead>
        <tr><th>Branch</th><th>Score</th><th>Level</th></tr>
      </thead>
      <tbody>
        {entries.map(([branch, score]) => {
          const { label, cls } = getLevel(score);
          return (
            <tr key={branch}>
              <td>{branch}</td>
              <td>{score.toFixed(2)}</td>
              <td><span className={`${styles.badge} ${styles[cls]}`}>{label}</span></td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
