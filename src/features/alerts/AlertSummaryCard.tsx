import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { cn } from "../../lib/cn";
import type { AlertSeverity } from "../../types/energy";
import { severityOrder, severityStyles } from "./alertVisuals";

export function AlertSummaryCard({ hourly }: { hourly: AlertSeverity[][] }) {
  const all = hourly.flat();
  const countOf = (severity: AlertSeverity) => all.filter((item) => item === severity).length;
  const peakHour = hourly.reduce((best, hour, i) => (hour.length > hourly[best].length ? i : best), 0);

  return (
    <Card className="pt-6.5 pb-6">
      <CardHeader title="Alert Summary" subtitle={`Last 24 hours · ${all.length} alerts`} />

      <div className="grid grid-cols-3 gap-2.5 pt-4 pb-4">
        {severityOrder.map((severity) => {
          const style = severityStyles[severity];
          return (
            <div key={severity} className={cn("flex flex-col gap-2 rounded-2xl px-3.5 py-3", style.soft)}>
              <span className={cn("flex items-center gap-2 text-[12px]", style.text)}>
                <span className={cn("size-1.75 rounded-full", style.dot)} />
                {style.label}
              </span>
              <span className="text-[30px] leading-[38px]">{countOf(severity)}</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pb-3 text-[12px]">
        <span className="text-body">Alerts per hour</span>
        <span className="text-muted">Peak {String(peakHour).padStart(2, "0")}:00</span>
      </div>

      <div className="flex h-24 items-end gap-1">
        {hourly.map((hour, i) => (
          <div key={i} className="flex flex-1 flex-col-reverse gap-0.5">
            {hour.length === 0 ? (
              <span className="h-1 rounded-[2px] bg-line" />
            ) : (
              hour.map((severity, j) => (
                <span key={j} className={cn("h-5 rounded-[3px]", severityStyles[severity].strip)} />
              ))
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-between pt-2 text-[10.5px] text-faint">
        {["00", "06", "12", "18", "Now"].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </Card>
  );
}