import { useState } from "react";
import { FileSearch } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { Segmented } from "../../components/ui/Segmented";
import { cn } from "../../lib/cn";
import type { MonthlyReport } from "../../data/reports";
import type { ReportTemplate } from "../../types/energy";
import { TrendChart } from "./TrendChart";

type Period = "week" | "month" | "quarter" | "year";

const periodOptions: { value: Period; label: string }[] = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "quarter", label: "Quarter" },
  { value: "year", label: "Year" },
];

type ReportPreviewCardProps = {
  report: ReportTemplate;
  data: MonthlyReport | null;
  className?: string;
};

export function ReportPreviewCard({ report, data, className }: ReportPreviewCardProps) {
  const [period, setPeriod] = useState<Period>("month");

  return (
    <Card className={cn("pt-6.5 pb-6", className)}>
      <CardHeader
        title={
          <span className="flex items-center gap-2.5">
            {data ? data.title : report.name}
            <span className="rounded-full bg-warning-soft px-2.25 py-0.75 text-[11.5px] text-[#b7861a]">Draft</span>
          </span>
        }
        subtitle={data ? data.subtitle : report.meta}
        action={<Segmented options={periodOptions} value={period} onChange={setPeriod} className="bg-[#f1f2f5] p-0.75" />}
      />

      {data ? (
        <>
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 pt-5 pb-5">
            {data.kpis.map((kpi) => (
              <div key={kpi.label} className="flex flex-col gap-2 rounded-[18px] bg-subtle px-4 py-3.5">
                <span className="text-[11.5px] text-muted">{kpi.label}</span>
                <span className="flex items-baseline gap-1">
                  <span className="text-[26px] leading-[33px]">{kpi.value}</span>
                  <span className="text-[12px] font-light text-faint">{kpi.unit}</span>
                </span>
                <span className="w-fit rounded-full bg-highlight px-2 py-0.5 text-[10.5px] font-medium">{kpi.delta}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pb-2.5">
            <span className="text-[13.5px]">Consumption trend · 2026</span>
            <span className="flex items-center gap-4 text-[12px] text-body">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-[3px] bg-[#e3e7ee]" />
                MWh / month
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-4.5 border-t-[1.5px] border-dashed border-ink" />
                Target {data.trend.target} MWh
              </span>
            </span>
          </div>
          <div className="-mx-1 overflow-x-auto px-1">
            <div className="min-w-[640px]">
              <TrendChart {...data.trend} /> 
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-16 text-center">
          <FileSearch className="size-6 text-muted" strokeWidth={1.5} />
          <p className="text-[13px] text-muted">A preview of this report isn't available in the demo yet.</p>
        </div>
      )}
    </Card>
  );
}