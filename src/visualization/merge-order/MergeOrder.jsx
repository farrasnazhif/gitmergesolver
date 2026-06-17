import styles from './MergeOrder.module.css';

export function MergeOrder({ order, algorithm }) {
  if (!order || order.length === 0) return null;

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>{algorithm} Algorithm</h3>
      <ol className={styles.list}>
        {order.map((item, i) => (
          <li key={i} className={styles.item}>
            <span className={styles.name}>{item}</span>
            {i < order.length - 1 && <span className={styles.arrow}>→</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}
