import { motion } from "motion/react";
import { easeOut } from "../../lib/motion";

type TrendChartProps = {
  months: string[];
  mwh: number[];
  target: number;
  currentIndex: number;
};

const W = 949;
const H = 196;
const LEFT = 34;
const BASE_Y = 174;
const PX_PER_MWH = 125 / 300;
const BAR_W = 49;

const yOf = (value: number) => BASE_Y - value * PX_PER_MWH;

export function TrendChart({ months, mwh, target, currentIndex }: TrendChartProps) {
  const slot = (W - LEFT) / mwh.length;
  const barX = (i: number) => LEFT + i * slot + (slot - BAR_W) / 2;
  const current = mwh[currentIndex];
  const isLowest = current === Math.min(...mwh);
  const label = `${current} MWh${isLowest ? " · lowest this year" : ""}`;
  const labelW = isLowest ? 156 : 70;
  const labelRight = barX(currentIndex) + BAR_W;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="img" aria-label="Monthly consumption compared with target">
      {[0, 100, 200, 300].map((value) => (
        <g key={value}>
          <line x1={LEFT} x2={W} y1={yOf(value)} y2={yOf(value)} stroke="#eef0f3" />
          <text x={0} y={yOf(value) + 4} className="fill-faint text-[10.5px]">{value}</text>
        </g>
      ))}

      {mwh.map((value, i) => {
        const fill = i === currentIndex ? "#f5c33b" : value <= target ? "#d3dcf5" : "#e3e7ee";
        return (
            <motion.rect
            key={months[i]}
            x={barX(i)}
            y={yOf(value)}
            width={BAR_W}
            height={value * PX_PER_MWH}
            rx={6}
            fill={fill}
            style={{ originY: 1 }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.15 + i * 0.03 }}
            />
        );
        })}

      <line x1={LEFT} x2={W} y1={yOf(target)} y2={yOf(target)} stroke="#17181c" strokeWidth={1.3} strokeDasharray="5 4" />

      <rect 
        x={labelRight - labelW}
        y={yOf(current) - 28} width={labelW}
        height={20} rx={10}
        className="fill-ink" 
        />
      <text x={labelRight - labelW / 2} y={yOf(current) - 14.5} textAnchor="middle" className="fill-white text-[11px]">
        {label}
      </text>

      {months.map((month, i) => (
        <text
          key={month}
          x={barX(i) + BAR_W / 2}
          y={191}
          textAnchor="middle"
          className={i === currentIndex ? "fill-ink text-[11px] font-medium" : "fill-faint text-[11px]"}
        >
          {month}
        </text>
      ))}
    </svg>
  );
}