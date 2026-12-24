import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { OpenButton } from "../../components/ui/OpenButton";
import { cn } from "../../lib/cn";
import type { FloorLoad, FloorStatus } from "../../types/energy";

const statusStyles: Record<FloorStatus, { label: string; pill: string }> = {
  critical: { label: "Critical", pill: "bg-critical text-white" },
  high: { label: "High", pill: "bg-highlight text-ink" },
  normal: { label: "Normal", pill: "bg-chip text-body" },
};

export function FloorLoadCard({ floors }: { floors: FloorLoad[] }) {
  return (
    <Card>
      <CardHeader title="Floor Load" subtitle="Highest consumers right now" action={<OpenButton />} />

      <ul className="flex flex-col gap-1.5 pt-4">
        {floors.map((item) => {
          const style = statusStyles[item.status];
          const isCritical = item.status === "critical";
          return (
            <li key={item.floor} className="flex h-12.5 items-center gap-3.5">
              <span
                className={cn(
                  "flex size-8.5 shrink-0 items-center justify-center rounded-full text-[12px]",
                  isCritical ? "bg-critical-soft text-critical-text" : "bg-chip",
                )}
              >
                {item.floor}
              </span>
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-sm">Floor {item.floor}</span>
                <span className="text-[11.5px] text-muted">{item.use}</span>
              </div>
              <span className="text-[13.5px]">{item.loadKw} kW</span>
              <span className={cn("flex h-6 w-19.5 items-center justify-center rounded-full text-[12px]", style.pill)}>
                {style.label}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}