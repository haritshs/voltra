import { useState } from "react";
import { ArrowDown, ArrowUp, ChartColumn, ChartLine, ChevronDown } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { IconButton } from "../../components/ui/IconButton";
import { cn } from "../../lib/cn";
import type { EnergyFlowData } from "../../types/energy";
import { EnergyFlowChart } from "./EnergyFlowChart";

type Total = { value: string; unit: string; label: string; trend: "up" | "down" };

type EnergyFlowCardProps = {
  totals: readonly Total[];
  flow: EnergyFlowData;
  liveKw: number;
};

const metrics = ["Power", "Cost", "Carbon"] as const;
type Metric = (typeof metrics)[number];

export function EnergyFlowCard({ totals, flow, liveKw }: EnergyFlowCardProps) {
  const [metric, setMetric] = useState<Metric>("Power");

  return (
    <Card>
      <CardHeader
        title="Energy Flow"
        subtitle="Updated 22/12/26 at 16:05"
        action={
          <div className="flex items-center gap-2">
            <button type="button" className="flex h-10 items-center gap-2 rounded-full border border-line bg-white pr-3.5 pl-4 text-[13px]">
              24h <ChevronDown className="size-3 text-muted" />
            </button>
            <IconButton label="Line view" outline className="size-10">
              <ChartLine className="size-3.75" strokeWidth={1.75} />
            </IconButton>
            <IconButton label="Bar view" outline className="size-10">
              <ChartColumn className="size-3.75" strokeWidth={1.75} />
            </IconButton>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 pt-5 sm:grid-cols-3">
        {totals.map((total) => {
          const [whole, decimal] = total.value.split(".");
          const TrendIcon = total.trend === "up" ? ArrowUp : ArrowDown;
          return (
            <div key={total.label} className="flex flex-col items-center gap-1">
              <p className="flex items-start gap-1.5">
                <span className="flex items-baseline gap-0.5">
                  <span className="text-[40px] leading-[50px] md:text-[58px] md:leading-[73px]">{whole}</span>
                  {decimal && <span className="text-[40px] leading-[50px] md:text-[58px] md:leading-[73px] text-ghost">.{decimal}</span>}
                  <span className="text-[17px] font-light text-faint">{total.unit}</span>
                </span>
                <TrendIcon className="size-3" strokeWidth={2} />
              </p>
              <p className="text-sm text-secondary">{total.label}</p>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-4.5 pb-3.5">
        <div role="tablist" className="flex gap-4.5">
          {metrics.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={metric === item}
              onClick={() => setMetric(item)}
              className={cn("text-[13.5px] transition-colors", metric === item ? "text-ink" : "text-[#b0b4bc] hover:text-ink")}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="flex items-center gap-1.75 text-[12.5px]">
          <span className="size-1.75 rounded-full bg-accent" />
          Live · {liveKw} kW
        </p>
      </div>

      <div className="-mx-1 overflow-x-auto px-1">
        <div className="min-w-[720px]">
          <EnergyFlowChart data={flow} />
        </div>
      </div>
    </Card>
  );
}