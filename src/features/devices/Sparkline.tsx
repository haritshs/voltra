type SparklineProps = {
  values: number[];
  highlightFrom: number;
};

const W = 347;
const H = 64;
const TOP = 10;
const BOTTOM = 47.3;

export function Sparkline({ values, highlightFrom }: SparklineProps) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const step = W / (values.length - 1);
  const points = values.map((value, i) => ({
    x: i * step,
    y: TOP + ((max - value) / (max - min || 1)) * (BOTTOM - TOP),
  }));
  const line = points.map((point, i) => `${i === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const area = `${line} L ${W} ${H} L 0 ${H} Z`;
  const highlightX = highlightFrom * step;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" aria-hidden>
      <defs>
        <linearGradient id="spark-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f28b82" stopOpacity="0.3" />
          <stop offset="1" stopColor="#f28b82" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x={highlightX} y={0} width={W - highlightX} height={H} rx={8} fill="#f28b82" fillOpacity={0.08} />
      <path d={area} fill="url(#spark-area)" />
      <path d={line} fill="none" stroke="#e5484d" strokeWidth={1.8} strokeLinejoin="round" />
    </svg>
  );
}