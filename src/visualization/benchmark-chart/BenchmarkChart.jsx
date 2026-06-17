import styles from "./BenchmarkChart.module.css";

export function BenchmarkChart({ results }) {
  if (!results || results.length === 0) return null;

  const maxTime = Math.max(
    ...results.flatMap((r) => [r.kahn.timeMs, r.dfs.timeMs]),
  );
  const chartWidth = 600;
  const chartHeight = 300;
  const barGroupWidth = chartWidth / results.length;
  const barWidth = barGroupWidth * 0.3;
  const padding = { top: 20, bottom: 50, left: 60, right: 20 };

  const scaleY = (v) =>
    chartHeight -
    padding.bottom -
    (v / maxTime) * (chartHeight - padding.top - padding.bottom);

  console.log(chartWidth + padding.left + padding.right);

  return (
    <div className={styles.container}>
      <svg width={700} height={chartHeight} className={styles.svg}>
        {/* Y axis */}
        <line
          x1={padding.left}
          y1={padding.top}
          x2={padding.left}
          y2={chartHeight - padding.bottom}
          stroke="#ccc"
        />
        <text
          x={10}
          y={chartHeight / 2}
          transform={`rotate(-90, 30, ${chartHeight / 2})`}
          fontSize="12"
          fill="#666"
        >
          Time (ms)
        </text>

        {results.map((r, i) => {
          const groupX =
            padding.left + i * barGroupWidth + barGroupWidth * 0.15;
          const kahnH =
            chartHeight - padding.bottom - scaleY(r.kahn.timeMs) - padding.top;
          const dfsH =
            chartHeight - padding.bottom - scaleY(r.dfs.timeMs) - padding.top;
          return (
            <g key={i}>
              <rect
                x={groupX}
                y={scaleY(r.kahn.timeMs)}
                width={barWidth}
                height={Math.max(
                  1,
                  chartHeight - padding.bottom - scaleY(r.kahn.timeMs),
                )}
                fill="#3498db"
              />
              <rect
                x={groupX + barWidth + 4}
                y={scaleY(r.dfs.timeMs)}
                width={barWidth}
                height={Math.max(
                  1,
                  chartHeight - padding.bottom - scaleY(r.dfs.timeMs),
                )}
                fill="#e74c3c"
              />
              <text
                x={groupX + barWidth}
                y={chartHeight - padding.bottom + 20}
                textAnchor="middle"
                fontSize="11"
                fill="#333"
              >
                {r.size}
              </text>
            </g>
          );
        })}

        {/* Legend */}
        <rect
          x={chartWidth - 520}
          y={10}
          width={12}
          height={12}
          fill="#3498db"
        />
        <text x={chartWidth - 500} y={20} fontSize="11" fill="#333">
          Kahn
        </text>
        <rect
          x={chartWidth - 520}
          y={28}
          width={12}
          height={12}
          fill="#e74c3c"
        />
        <text x={chartWidth - 500} y={38} fontSize="11" fill="#333">
          DFS
        </text>
      </svg>
    </div>
  );
}
