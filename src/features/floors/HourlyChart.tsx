import { smoothPath } from "../../lib/chart";
import { motion } from "motion/react";
import { easeOut } from "../../lib/motion";

type HourlyChartProps = {
  values: number[];
  baseline: number[];
  nowIndex: number;
  businessStart: number;
  businessEnd: number;
};

const W = 949;
const H = 200;
const LEFT = 34;
const BASE_Y = 178;
const PX_PER_KW = 146 / 60;
const BAR_W = 23;

const yOf = (kw: number) => BASE_Y - kw * PX_PER_KW;

export function HourlyChart({ values, baseline, nowIndex, businessStart, businessEnd }: HourlyChartProps) {
  const slot = (W - LEFT) / values.length;
  const centerOf = (i: number) => LEFT + i * slot + slot / 2;
  const isAfterHours = (hour: number) => hour < businessStart || hour >= businessEnd;
  const baselinePath = smoothPath(baseline.map((kw, i) => ({ x: centerOf(i), y: yOf(kw) })));
  const nowX = centerOf(nowIndex);
  const nowTop = yOf(values[nowIndex]);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="img" aria-label="Hourly load today compared with baseline">
      <rect x={LEFT} y={0} width={businessStart * slot} height={BASE_Y} className="fill-ink/4" />
      <rect x={LEFT + businessEnd * slot} y={0} width={(values.length - businessEnd) * slot} height={BASE_Y} className="fill-ink/4" />
      <text x={LEFT + 7} y={13} className="fill-muted text-[10.5px]">After hours</text>
      <text x={LEFT + businessEnd * slot + 7} y={13} className="fill-muted text-[10.5px]">After hours</text>

      {[0, 20, 40, 60].map((kw) => (
        <g key={kw}>
          <line x1={LEFT} x2={W} y1={yOf(kw)} y2={yOf(kw)} stroke="#e9ebef" />
          <text x={0} y={yOf(kw) + 4} className="fill-faint text-[10.5px]">{kw}</text>
        </g>
      ))}

      {values.map((kw, hour) => (
        <motion.rect
          key={hour}
          x={centerOf(hour) - BAR_W / 2}
          y={yOf(kw)}
          width={BAR_W}
          height={kw * PX_PER_KW}
          rx={4}
          fill={isAfterHours(hour) ? "#f28b82" : "#a9c1f5"}
          opacity={hour === nowIndex ? 1 : 0.85}
          style={{ originY: 1 }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, ease: easeOut, delay: 0.15 + hour * 0.02}}
        />
      ))}

      <path d={baselinePath} fill="none" stroke="#17181c" strokeWidth={1.5} strokeDasharray="5 4" />

      <line x1={nowX} x2={nowX} y1={0} y2={BASE_Y} className="stroke-ink/25" />
      <rect x={nowX - 84} y={nowTop - 24} width={78} height={17} rx={8.5} className="fill-ink" />
      <text x={nowX - 45} y={nowTop - 12.5} textAnchor="middle" className="fill-white text-[10.5px]">
        Now · {values[nowIndex]} kW
      </text>

      {values.map((_, hour) =>
        hour % 3 === 0 ? (
          <text key={hour} x={centerOf(hour)} y={196} textAnchor="middle" className="fill-faint text-[10.5px]">
            {String(hour).padStart(2, "0")}
          </text>
        ) : null,
      )}
    </svg>
  );
}