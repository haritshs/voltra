import { useState } from "react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { Segmented } from "../../components/ui/Segmented";
import { cn } from "../../lib/cn";
import type { FloorLevel, StackFloor } from "../../types/energy";
import { motion } from "motion/react";
import { easeOut } from "../../lib/motion";

const MAX_KW = 66;

const levelStyles: Record<FloorLevel, { label: string; bar: string }> = {
  low: { label: "Low", bar: "bg-[#d5d9e1]" },
  normal: { label: "Normal", bar: "bg-normal" },
  high: { label: "High", bar: "bg-highlight" },
  critical: { label: "Critical", bar: "bg-critical" },
};

function levelOf(item: StackFloor): FloorLevel {
  if (item.critical) return "critical";
  if (item.loadKw >= 45) return "high";
  if (item.loadKw < 30) return "low";
  return "normal";
}

type Unit = "kw" | "pct";

const unitOptions: { value: Unit; label: string }[] = [
  { value: "kw", label: "kW" },
  { value: "pct", label: "%" },
];

export function BuildingStackCard({ floors, className }: { floors: StackFloor[]; className?: string }) {
  const [unit, setUnit] = useState<Unit>("kw");

  const total = floors.reduce((sum, item) => sum + item.loadKw, 0);
  const average = Math.round(total / floors.length);
  const peak = floors.reduce((max, item) => (item.loadKw > max.loadKw ? item : max));
  const aboveBaseline = floors.filter((item) => ["high", "critical"].includes(levelOf(item))).length;

  const stats = [
    { label: "Avg / floor", value: `${average} kW`, danger: false },
    { label: "Peak floor", value: String(peak.floor), danger: false },
    { label: "Above baseline", value: String(aboveBaseline), danger: true },
  ];

  return (
    <Card className={cn("pb-6", className)}>
      <CardHeader
        title="Building Stack"
        subtitle={`${floors.length} floors · live load per level`}
        action={<Segmented options={unitOptions} value={unit} onChange={setUnit} className="bg-[#f1f2f5] p-0.75" />}
      />

      <div className="grid grid-cols-3 gap-2.5 pt-4.5 pb-3.5">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-0.75 rounded-[14px] bg-subtle px-3 py-2.5">
            <span className="text-[11px] text-muted">{stat.label}</span>
            <span className={cn("text-[17px]", stat.danger && "text-critical-text")}>{stat.value}</span>
          </div>
        ))}
      </div>

      <ul className="flex flex-col gap-0.75">
        {floors.map((item, index) => {
          const level = levelOf(item);
          const isCritical = level === "critical";
          const value = unit === "kw" ? `${item.loadKw} kW` : `${Math.round((item.loadKw / total) * 100)}%`;
          return (
            <li
              key={item.floor}
              className={cn("flex h-6 items-center gap-2.5 rounded-lg pr-2 pl-1.5", isCritical && "bg-critical-soft")}
            >
              <span className={cn("w-5.5 text-right text-[11.5px]", isCritical ? "text-critical-text" : "text-muted")}>
                {item.floor}
              </span>
              <span className={cn("h-3.5 flex-1 overflow-hidden rounded-[5px]", isCritical ? "bg-white" : "bg-[#f1f2f5]")}>
                <motion.span
                  className={cn("block h-full rounded-[5px]", levelStyles[level].bar)}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(item.loadKw / MAX_KW, 1) * 100}%` }}
                  transition={{ duration: 0.7, ease: easeOut, delay: 0.2 + index * 0.02 }}
                />
              </span>
              <span className={cn("w-10.5 text-right text-[11.5px]", isCritical && "text-critical-text")}>{value}</span>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto flex justify-between pt-3">
        {(Object.keys(levelStyles) as FloorLevel[]).map((level) => (
          <span key={level} className="flex items-center gap-1.5 text-[12px] text-body">
            <span className={cn("size-2.5 rounded-[3px]", levelStyles[level].bar)} />
            {levelStyles[level].label}
          </span>
        ))}
      </div>
    </Card>
  );
}