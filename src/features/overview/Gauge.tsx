import { cn } from "../../lib/cn";
import { CountUp } from "../../components/ui/CountUp";
import { motion } from "motion/react";
import { easeOut } from "../../lib/motion";

type GaugeProps = {
  percent: number;
  caption: string;
  className?: string;
};

const CX = 182;
const CY = 158;
const R = 148;

function pointAt(fraction: number) {
  const angle = Math.PI + fraction * Math.PI;
  return { x: CX + R * Math.cos(angle), y: CY + R * Math.sin(angle) };
}

function arcTo(fraction: number) {
  const start = pointAt(0);
  const end = pointAt(fraction);
  return `M ${start.x} ${start.y} A ${R} ${R} 0 0 1 ${end.x} ${end.y}`;
}

export function Gauge({ percent, caption, className }: GaugeProps) {
  const fraction = Math.min(Math.max(percent / 100, 0), 1);
  const knob = pointAt(fraction);

  return (
    <div className={cn("relative", className)}>
      <svg viewBox="0 0 364 165" className="w-full" aria-hidden>
        <defs>
          <radialGradient id="gauge-fill" cx={CX} cy={CY} r={150} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="0.7" stopColor="#fdf0c8" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fbe3a0" stopOpacity="0.5" />
          </radialGradient>
          <linearGradient id="gauge-progress" x1={CX - 150} x2={CX + 150} y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f28a4c" />
            <stop offset="1" stopColor="#f7cc45" />
          </linearGradient>
        </defs>
        <path d={`M ${CX - 150} ${CY} A 150 150 0 0 1 ${CX + 150} ${CY} Z`} fill="url(#gauge-fill)" />
        <motion.path d={arcTo(1)} fill="none" stroke="#eceef1" strokeWidth={4} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: easeOut, delay: 0.2 }} />
        <path d={arcTo(fraction)} fill="none" stroke="url(#gauge-progress)" strokeWidth={4} strokeLinecap="round" />
        <motion.circle cx={knob.x} cy={knob.y} r={6.5} fill="#f28a4c" stroke="#ffffff" strokeWidth={2.5} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35, ease: easeOut, delay: 1.2 }}/>
      </svg>

      <div className="absolute inset-x-0 top-21.25 flex flex-col items-center gap-1.5">
        <p className="flex items-start gap-0.5">
          <CountUp value={percent} className="text-[28px] leading-[35px]" />
          <span className="text-[11px] text-faint">%</span>
        </p>
        <p className="text-[12.5px] text-secondary">{caption}</p>
      </div>
    </div>
  );
}