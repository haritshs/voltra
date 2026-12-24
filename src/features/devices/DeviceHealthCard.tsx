import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";

type DeviceHealthCardProps = {
  total: number;
  floors: number;
  online: number;
  alerts: number;
  offline: number;
  avgHealth: number;
  firmwareDue: number;
  ticketsOpen: number;
};

const R = 70;
const C = 2 * Math.PI * R;

export function DeviceHealthCard({ total, floors, online, alerts, offline, avgHealth, firmwareDue, ticketsOpen }: DeviceHealthCardProps) {
  const segments = [
    { label: "Online", value: online, color: "#a9c1f5" },
    { label: "Alerts", value: alerts, color: "#f28b82" },
    { label: "Offline", value: offline, color: "#d5d9e1" },
  ];

  let offset = 0;
  const arcs = segments.map((segment) => {
    const length = (segment.value / total) * C;
    const arc = { ...segment, length, offset };
    offset += length;
    return arc;
  });

  const stats = [
    { label: "Avg health", value: `${avgHealth}%` },
    { label: "Firmware due", value: String(firmwareDue) },
    { label: "Tickets open", value: String(ticketsOpen) },
  ];

  return (
    <Card className="pt-6.5 pb-6">
      <CardHeader title="Device Health" subtitle={`${total} devices · ${floors} floors`} />

      <div className="flex items-center gap-6 pt-5">
        <div className="relative size-40 shrink-0">
          <svg viewBox="0 0 160 160" className="size-full -rotate-90" aria-hidden>
            <circle cx={80} cy={80} r={R} fill="none" stroke="#f1f2f5" strokeWidth={14} />
            {arcs.map((arc) => (
              <circle
                key={arc.label}
                cx={80}
                cy={80}
                r={R}
                fill="none"
                stroke={arc.color}
                strokeWidth={14}
                strokeDasharray={`${arc.length} ${C - arc.length}`}
                strokeDashoffset={-arc.offset}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
            <span className="text-[30px] leading-[38px]">{Math.round((online / total) * 100)}%</span>
            <span className="text-[12px] text-muted">online</span>
          </div>
        </div>

        <ul className="flex flex-1 flex-col gap-3.5">
          {segments.map((segment) => (
            <li key={segment.label} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[13px] text-body">
                <span className="size-2.5 rounded-[3px]" style={{ backgroundColor: segment.color }} />
                {segment.label}
              </span>
              <span className="text-[15px]">{segment.value}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-3 gap-2.5 pt-5">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-0.75 rounded-[14px] bg-subtle px-3 py-2.5">
            <span className="text-[11px] text-muted">{stat.label}</span>
            <span className="text-[17px]">{stat.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}