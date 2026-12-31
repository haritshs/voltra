import { ChevronDown } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { HourlyChart } from "./HourlyChart";

type LoadTodayCardProps = {
  subtitle: string;
  values: number[];
  baseline: number[];
  nowIndex: number;
  businessStart: number;
  businessEnd: number;
};

export function LoadTodayCard({ subtitle, ...chart }: LoadTodayCardProps) {
  return (
    <Card className="pt-6.5 pb-6">
      <CardHeader
        title="Load Today vs Baseline"
        subtitle={subtitle}
        action={
          <div className="flex items-center gap-4 text-[12px] text-body">
            <span className="flex items-center gap-1.75">
              <span className="size-2.5 rounded-[3px] bg-normal" />
              Business hours
            </span>
            <span className="flex items-center gap-1.75">
              <span className="size-2.5 rounded-[3px] bg-critical" />
              Above baseline
            </span>
            <span className="flex items-center gap-1.75">
              <span className="w-4.5 border-t-[1.5px] border-dashed border-ink" />
              Baseline
            </span>
            <button type="button" className="flex h-8.5 items-center gap-2 rounded-full border border-line bg-white pr-3 pl-3.5 text-[12.5px] text-ink">
              Today
              <ChevronDown className="size-3 text-muted" />
            </button>
          </div>
        }
      />
      <div className="pt-3.5">
        <div className="-mx-1 overflow-x-auto px-1">
          <div className="min-w-[640px]">
            <HourlyChart {...chart} />
          </div>
        </div>
      </div>
    </Card>
  );
}