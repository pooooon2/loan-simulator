type Row = {
  year: number;
  remaining: number;
};

export default function Chart({ yearly }: { yearly: Row[] }) {
  if (!yearly.length || yearly.length < 2) return null;

  const width = 600;
  const height = 240;
  const padding = 40;

  const max = Math.max(...yearly.map((y) => y.remaining), 1);

  const getX = (i: number) =>
    padding + (i / (yearly.length - 1)) * (width - padding * 2);

  const getY = (value: number) =>
    height - padding - (value / max) * (height - padding * 2);

  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm">
      <div className="text-sm font-medium mb-2">残高推移グラフ</div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-60">
        {/* 横グリッド線 */}
        {[0, 0.25, 0.5, 0.75, 1].map((r) => {
          const y = getY(max * r);
          return (
            <g key={r}>
              <line
                x1={padding}
                x2={width - padding}
                y1={y}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
              <text
                x={padding - 6}
                y={y + 4}
                fontSize="10"
                textAnchor="end"
                fill="#64748b"
              >
                {Math.round(max * r).toLocaleString()}
              </text>
            </g>
          );
        })}

        {/* 縦グリッド線（年） */}
        {yearly.map((d, i) => {
          if (i % Math.ceil(yearly.length / 6) !== 0) return null;
          const x = getX(i);

          return (
            <g key={i}>
              <line
                y1={padding}
                y2={height - padding}
                x1={x}
                x2={x}
                stroke="#f1f5f9"
                strokeWidth="1"
              />
              <text
                x={x}
                y={height - padding + 14}
                fontSize="10"
                textAnchor="middle"
                fill="#64748b"
              >
                {d.year}
              </text>
            </g>
          );
        })}

        {/* 折れ線 */}
        {yearly.map((d, i) => {
          if (i === 0) return null;

          return (
            <line
              key={i}
              x1={getX(i - 1)}
              y1={getY(yearly[i - 1].remaining)}
              x2={getX(i)}
              y2={getY(d.remaining)}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    </div>
  );
}
