import { ArrowUpRight, Settings } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { IconButton } from "../../components/ui/IconButton";
import { cn } from "../../lib/cn";
import type { Anomaly, AnomalyStatus } from "../../types/energy";

const columns = "grid grid-cols-[306fr_170fr_150fr_100fr_90fr_131fr] items-center";

const statusStyles: Record<AnomalyStatus, { label: string; className: string }> = {
  critical: { label: "Critical", className: "bg-critical-soft text-critical-text" },
  warning: { label: "Warning", className: "bg-warning-soft text-warning" },
  info: { label: "Info", className: "bg-info-soft text-info" },
};

function StatusChip({ status }: { status: AnomalyStatus }) {
  const style = statusStyles[status];
  return (
    <span className={cn("inline-flex h-6.5 items-center gap-1.75 rounded-full pr-3 pl-2.75 text-[13px]", style.className)}>
      <span className="size-1.75 rounded-full bg-current" />
      {style.label}
    </span>
  );
}

export function AnomaliesCard({ anomalies, className }: { anomalies: Anomaly[]; className?: string }) {
  return (
    <Card className={className}>
      <CardHeader
        title="Active Anomalies"
        subtitle="Ranked by wasted energy"
        action={
          <div className="flex gap-2">
            <IconButton label="Anomaly settings" outline className="size-11">
              <Settings className="size-3.75" strokeWidth={1.75} />
            </IconButton>
            <IconButton label="Open alerts" outline className="size-11">
              <ArrowUpRight className="size-3.75" strokeWidth={1.75} />
            </IconButton>
          </div>
        }
      />

      <div className="-mx-1 overflow-x-auto px-1">
        <div className="min-w-[760px]">
          <div className="pt-4">
            <div className={cn(columns, "pb-2.5 text-[11.5px] text-muted")}>
              <span>Anomaly</span>
              <span>Location</span>
              <span>Status</span>
              <span>Waste</span>
              <span>Since</span>
              <span>Action</span>
            </div>

            {anomalies.map((item) => (
              <div key={item.id} className={cn(columns, "h-13 text-[13.5px]")}>
                <span>
                  #{item.id} · {item.title}
                </span>
                <span className="text-body">{item.location}</span>
                <span>
                  <StatusChip status={item.status} />
                </span>
                <span>{item.wasteKw === null ? "—" : `${item.wasteKw} kW`}</span>
                <span className="text-body">{item.since}</span>
                <span>
                  <Button
                    variant={item.action.primary ? "primary" : "secondary"}
                    className="h-7.5 px-3.5 text-[13px] font-normal"
                  >
                    {item.action.label}
                  </Button>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </Card>
  );
}