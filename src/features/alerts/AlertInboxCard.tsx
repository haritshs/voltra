import { ArrowUpRight, Check, ChevronDown, Cpu, MapPin, Search } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { IconButton } from "../../components/ui/IconButton";
import { cn } from "../../lib/cn";
import type { AlertItem, AlertState } from "../../types/energy";
import { deviceIcons } from "../devices/deviceVisuals";
import { severityOrder, severityStyles } from "./alertVisuals";

const tabs: { value: AlertState; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "acknowledged", label: "Acknowledged" },
  { value: "resolved", label: "Resolved" },
];

type AlertInboxCardProps = {
  alerts: AlertItem[];
  tab: AlertState;
  onTabChange: (tab: AlertState) => void;
  tabCounts: Record<AlertState, number>;
  search: string;
  onSearchChange: (value: string) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onAcknowledgeAll: () => void;
  className?: string;
};

function AlertRow({ alert, isSelected, onSelect }: { alert: AlertItem; isSelected: boolean; onSelect: () => void }) {
  const style = severityStyles[alert.severity];
  const Icon = deviceIcons[alert.icon];

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={cn(
        "flex min-h-20 w-full items-center py-3 gap-3.5 rounded-[18px] border px-3 text-left transition-colors",
        isSelected ? "border-highlight bg-[#fdf1e6]" : "border-transparent hover:bg-subtle",
      )}
    >
      <span className={cn("h-14.5 w-1 shrink-0 rounded-full", style.strip)} />
      <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", style.soft, style.text)}>
        <Icon className="size-4.5" strokeWidth={1.75} />
      </span>

      <span className="flex flex-1 flex-col gap-1.5">
        <span className="flex items-center gap-2">
          <span className="text-sm">{alert.title}</span>
          <span className="text-[11.5px] text-faint">#{alert.id}</span>
        </span>
        <span className="text-[12.5px] text-secondary">{alert.description}</span>
        <span className="flex flex-wrap gap-1.5">
          <span className="flex h-5 items-center gap-1 rounded-full bg-[#f1f2f5] px-2 text-[11.5px] text-body">
            <MapPin className="size-2.75" strokeWidth={2} />
            {alert.location}
          </span>
          <span className="flex h-5 items-center gap-1 rounded-full bg-[#f1f2f5] px-2 text-[11.5px] text-body">
            <Cpu className="size-2.75" strokeWidth={2} />
            {alert.device}
          </span>
        </span>
      </span>

      <span className="flex flex-col items-end gap-2">
        <span className="text-[12px] text-muted">{alert.time}</span>
        {alert.assignee ? (
          <span className="flex size-6.5 items-center justify-center rounded-full bg-linear-135 from-[#fbd86a] to-[#a9c1f5] text-[10px] font-medium">
            {alert.assignee}
          </span>
        ) : (
          <span className="flex h-6 items-center rounded-full border border-[#dde0e5] px-2.5 text-[11.5px] text-secondary">
            Assign
          </span>
        )}
      </span>
    </button>
  );
}

export function AlertInboxCard(props: AlertInboxCardProps) {
  const { alerts, tab, onTabChange, tabCounts, search, onSearchChange } = props;
  const { selectedId, onSelect, onAcknowledgeAll, className } = props;

  return (
    <Card className={cn("pt-6.5 pb-5.5", className)}>
      <CardHeader
        title="Alert Inbox"
        subtitle={`${tabCounts.open} open · grouped by severity · live`}
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onAcknowledgeAll}
              disabled={tabCounts.open === 0}
              className="flex h-9.5 items-center gap-2 rounded-full border border-line bg-white px-4 text-[12.5px] transition-colors hover:bg-subtle disabled:opacity-50"
            >
              <Check className="size-3.5" strokeWidth={1.75} />
              Acknowledge all
            </button>
            <IconButton label="Open alert center" outline className="size-10">
              <ArrowUpRight className="size-3.75" strokeWidth={1.75} />
            </IconButton>
          </div>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-5 pb-3">
        <div role="tablist" className="flex gap-1 rounded-full bg-[#f1f2f5] p-1">
          {tabs.map((item) => {
            const isActive = item.value === tab;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(item.value)}
                className={cn(
                  "flex h-7.5 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] transition-colors",
                  isActive ? "bg-ink text-white" : "hover:bg-white/60",
                )}
              >
                {item.label}
                <span className={cn("text-[11.5px]", isActive ? "text-faint" : "text-muted")}>{tabCounts[item.value]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex gap-2">
          <label className="flex h-9.5 w-full sm:w-52.5 items-center gap-2 rounded-full bg-subtle px-3.5">
            <Search className="size-3.5 shrink-0 text-muted" strokeWidth={1.75} />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search alerts"
              className="w-full bg-transparent text-[12.5px] outline-none placeholder:text-faint"
            />
          </label>
          <button type="button" className="flex h-9.5 items-center gap-2 rounded-full border border-line bg-white pr-3 pl-3.5 text-[12.5px]">
            Severity
            <ChevronDown className="size-3 text-muted" />
          </button>
        </div>
      </div>

      {alerts.length === 0 && (
        <p className="py-20 text-center text-[13px] text-muted">No alerts here. Nice work.</p>
      )}

      <div className="flex flex-col">
        {severityOrder.map((severity) => {
          const group = alerts.filter((alert) => alert.severity === severity);
          if (group.length === 0) return null;
          const style = severityStyles[severity];
          return (
            <section key={severity} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 pt-2.5 pb-1.5">
                <span className={cn("size-1.75 rounded-full", style.dot)} />
                <span className="text-[12px] text-body">
                  {style.label} · {group.length}
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>
              {group.map((alert) => (
                <AlertRow
                  key={alert.id}
                  alert={alert}
                  isSelected={alert.id === selectedId}
                  onSelect={() => onSelect(alert.id)}
                />
              ))}
            </section>
          );
        })}
      </div>
    </Card>
  );
}