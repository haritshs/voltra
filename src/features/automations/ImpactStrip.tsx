import { Card } from "../../components/ui/Card";
import { cn } from "../../lib/cn";
import { formatJt } from "../../lib/format";

type ImpactStripProps = {
  stats: {
    total: number;
    runsToday: number;
    runsDelta: string;
    energySaved: string;
    energyDelta: string;
    moneySaved: string;
    moneyDelta: string;
    successRate: string;
    dailySavingsJt: number[];
  };
  activeCount: number;
};

export function ImpactStrip({ stats, activeCount }: ImpactStripProps) {
  const days = stats.dailySavingsJt;
  const average = days.reduce((sum, value) => sum + value, 0) / days.length;
  const max = Math.max(...days);

  const metrics = [
    { label: "Active automations", value: String(activeCount), unit: `/ ${stats.total}` },
    { label: "Runs today", value: String(stats.runsToday), delta: stats.runsDelta },
    { label: "Energy saved · Dec", value: stats.energySaved, unit: "MWh", delta: stats.energyDelta },
    { label: "Money saved · Dec", value: stats.moneySaved, unit: "jt", delta: stats.moneyDelta },
    { label: "Success rate", value: stats.successRate, unit: "%" },
  ];

  return (
    <Card className="items-start gap-6 px-6 py-6 xl:h-36.5 xl:flex-row xl:items-center xl:justify-between xl:px-8.25 xl:py-0">
      <div className="grid grid-cols-2 gap-5 md:flex md:gap-0 md:divide-x md:divide-[#e9ebef]">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-1.5 md:px-7 md:first:pl-0">
            <span className="text-[12.5px] text-muted">{metric.label}</span>
            <span className="flex items-center gap-3">
              <span className="flex items-baseline gap-1">
                <span className="text-[34px] leading-[43px]">{metric.value}</span>
                {metric.unit && <span className="text-sm font-light text-faint">{metric.unit}</span>}
              </span>
              {metric.delta && (
                <span className="rounded-full bg-highlight px-2 py-0.5 text-[11px] font-medium">{metric.delta}</span>
              )}
            </span>
          </div>
        ))}
      </div>

      <div className="flex w-full flex-col gap-2 xl:w-75">
        <span className="flex justify-between text-[12px]">
          <span className="text-muted">Daily savings · Dec</span>
          <span>Rp {formatJt(average)} jt avg</span>
        </span>
        <div className="flex h-13 items-end gap-0.75">
          {days.map((value, i) => (
            <span
              key={i}
              className={cn("flex-1 rounded-[3px]", i === days.length - 1 ? "bg-accent" : "bg-[#e3e7ee]")}
              style={{ height: `${(value / max) * 100}%` }}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}