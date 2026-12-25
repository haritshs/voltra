import { useState } from "react";
import { Clock, Layers, Search, } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { IconButton } from "../../components/ui/IconButton";
import { Switch } from "../../components/ui/Switch";
import { cn } from "../../lib/cn";
import type { Automation, AutomationFilter } from "../../types/energy";
import { automationIcons } from "./automationVisuals";


const filters: { value: AutomationFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "energy", label: "Energy" },
  { value: "comfort", label: "Comfort" },
  { value: "paused", label: "Paused" },
];

type AutomationListCardProps = {
  automations: Automation[];
  total: number;
  activeCount: number;
  active: Record<string, boolean>;
  onToggle: (id: string, on: boolean) => void;
  selectedId: string;
  onSelect: (id: string) => void;
};

export function AutomationListCard(props: AutomationListCardProps) {
  const { automations, total, activeCount, active, onToggle, selectedId, onSelect } = props;
  const [filter, setFilter] = useState<AutomationFilter>("all");

  const visible = automations.filter((item) => {
    if (filter === "paused") return !active[item.id];
    if (filter === "all") return true;
    return item.category === filter;
  });

  return (
    <Card className="h-full pt-6.5 pb-6">
      <CardHeader
        title="Automations"
        subtitle={`${total} total · ${activeCount} active · ${total - activeCount} paused`}
        action={
          <IconButton label="Search automations" outline className="size-10">
            <Search className="size-3.75" strokeWidth={1.75} />
          </IconButton>
        }
      />

      <div role="tablist" className="mt-4 mb-3.5 flex w-fit gap-0 rounded-full bg-[#f1f2f5] p-1">
        {filters.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={item.value === filter}
            onClick={() => setFilter(item.value)}
            className={cn(
              "h-7 rounded-full px-3.5 text-[12.5px] transition-colors",
              item.value === filter ? "bg-ink text-white" : "hover:bg-white/60",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {visible.map((item) => {
          const Icon = automationIcons[item.icon];
          const isSelected = item.id === selectedId;
          const isOn = active[item.id];
          return (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => onSelect(item.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(item.id);
                }
              }}
              className={cn(
                "flex h-19 cursor-pointer items-center gap-3.5 rounded-[20px] border-[1.5px] px-3.5 transition-colors",
                isSelected ? "border-accent bg-white" : "border-transparent bg-subtle hover:bg-[#eef0f3]",
              )}
            >
              <span
                className={cn(
                  "flex size-10.5 shrink-0 items-center justify-center rounded-full",
                  isSelected ? "bg-warning-soft" : "bg-white",
                )}
              >
                <Icon className="size-4.5" strokeWidth={1.75} />
              </span>
              <span className="flex flex-1 flex-col gap-1">
                <span className="text-sm">{item.name}</span>
                <span className="flex items-center gap-1.5 text-[11.5px] text-muted">
                  <Clock className="size-2.75" strokeWidth={2} />
                  {item.trigger}
                </span>
                <span className="text-[11.5px] text-body">{isOn ? item.stats : "Paused"}</span>
              </span>
              <span onClick={(event) => event.stopPropagation()}>
                <Switch checked={isOn} label={`Toggle ${item.name}`} onChange={(checked) => onToggle(item.id, checked)} />
              </span>
            </div>
          );
        })}
        {visible.length === 0 && <p className="py-10 text-center text-[12.5px] text-muted">No automations in this filter.</p>}
      </div>

      <button
        type="button"
        className="mt-auto flex h-16 items-center gap-3 rounded-[20px] border border-dashed border-[#d5d9e1] px-4 text-left transition-colors hover:border-ink"
      >
        <span className="flex size-8.5 items-center justify-center rounded-full bg-[#f1f2f5]">
          <Layers className="size-3.75" strokeWidth={1.75} />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-[13.5px]">Browse templates</span>
          <span className="text-[11.5px] text-muted">24 ready-made recipes for buildings</span>
        </span>
      </button>
    </Card>
  );
}