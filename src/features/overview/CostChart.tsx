import { formatJt } from "../../lib/format";
import { smoothPath } from "../../lib/chart";
import { motion } from "motion/react";
import { easeOut } from "../../lib/motion";

type CostChartProps = {
  days: string[];
  values: number[];
  activeIndex: number;
  className?: string;
};

const W = 364;
const H = 112;
const TOP = 62;
const BOTTOM = 96;

export function CostChart({ days, values, activeIndex, className }: CostChartProps) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values.map((value, i) => ({
    x: (i / (values.length - 1)) * W,
    y: TOP + ((max - value) / (max - min || 1)) * (BOTTOM - TOP),
  }));
  const line = smoothPath(points);
  const area = `${line} L ${W} ${H} L 0 ${H} Z`;
  const active = points[activeIndex];

  return (
    <div className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="cost-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f7cc45" stopOpacity="0.35" />
            <stop offset="1" stopColor="#f7cc45" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d={area} fill="url(#cost-area)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }}/>
        <motion.path d={line} fill="none" stroke="#f2c230" strokeWidth={2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease: easeOut, delay: 0.2 }}/>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
          <circle cx={active.x} cy={active.y} r={6} fill="#ffffff" stroke="#f2c230" strokeWidth={2.5} />
          <text x={active.x} y={active.y - 16} textAnchor="middle" className="fill-ink text-[13px]">
    
          <tspan className="fill-muted text-[8px]">Rp </tspan>
          {formatJt(values[activeIndex])}
          <tspan className="fill-muted text-[8px]"> jt</tspan>
        </text>
        </motion.g>
      </svg>

      <div className="mt-3 flex justify-between text-[10.5px]">
        {days.map((day, i) => (
          <span key={i} className={i === activeIndex ? "font-medium text-ink" : "text-faint"}>
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}