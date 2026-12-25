import { Clock, Mail } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { cn } from "../../lib/cn";
import type { ReportSchedule } from "../../types/energy";

export function ScheduledCard({ schedules, className }: { schedules: ReportSchedule[]; className?: string }) {
  return (
    <Card className={cn("pt-6.5 pb-6", className)}>
      <CardHeader title="Scheduled" subtitle="Delivered automatically by email" />
      <ul className="flex flex-col pt-2.5">
        {schedules.map((schedule) => (
          <li key={schedule.id} className="flex h-13.75 items-center gap-3 border-b border-[#eef0f3] last:border-b-0">
            <span className="flex size-8.5 shrink-0 items-center justify-center rounded-full bg-warning-soft text-[#b7861a]">
              <Clock className="size-3.75" strokeWidth={1.75} />
            </span>
            <span className="flex flex-1 flex-col gap-0.75">
              <span className="text-[13px]">{schedule.name}</span>
              <span className="flex items-center gap-1.5 text-[11.5px] text-muted">
                <Mail className="size-2.75" strokeWidth={2} />
                {schedule.to}
              </span>
            </span>
            <span className="text-[11.5px] text-body">{schedule.next}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}