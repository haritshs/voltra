import { useState } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { IconButton } from "../../components/ui/IconButton";
import { Switch } from "../../components/ui/Switch";
import { cn } from "../../lib/cn";
import type { ViewId } from "../../types/energy";
import { listIcons } from "./alertVisuals";

type IconName = keyof typeof listIcons;

type ViewsRulesCardProps = {
  views: readonly { id: ViewId; label: string; icon: IconName }[];
  counts: Record<ViewId, number>;
  selected: ViewId | null;
  onSelect: (id: ViewId | null) => void;
  rules: readonly { id: string; label: string; icon: IconName; on: boolean }[];
  className?: string;
};

export function ViewsRulesCard({ views, counts, selected, onSelect, rules, className }: ViewsRulesCardProps) {
  const [ruleState, setRuleState] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(rules.map((rule) => [rule.id, rule.on])),
  );

  return (
    <Card className={cn("pt-6.5 pb-6", className)}>
      <CardHeader
        title="Saved Views"
        subtitle="Quick filters for your team"
        action={
          <IconButton label="Add view" outline className="size-9">
            <Plus className="size-3.5" strokeWidth={1.75} />
          </IconButton>
        }
      />

      <ul className="flex flex-col gap-1.5 pt-4">
        {views.map((view) => {
          const Icon = listIcons[view.icon];
          const isActive = view.id === selected;
          return (
            <li key={view.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(isActive ? null : view.id)}
                className={cn(
                  "flex h-10.5 w-full items-center gap-3 rounded-[14px] pr-3 pl-1.5 text-left transition-colors",
                  isActive ? "bg-ink text-white" : "bg-subtle hover:bg-[#eef0f3]",
                )}
              >
                <span className={cn("flex size-7.5 items-center justify-center rounded-full", isActive ? "bg-[#2a2b30]" : "bg-white")}>
                  <Icon className="size-3.5" strokeWidth={1.75} />
                </span>
                <span className="flex-1 text-[13.5px]">{view.label}</span>
                <span className={cn("text-[13px]", isActive ? "text-faint" : "text-muted")}>{counts[view.id]}</span>
                <ChevronRight className={cn("size-3.5", isActive ? "text-white/60" : "text-muted")} strokeWidth={1.75} />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col gap-1 pt-6 pb-3">
        <span className="text-sm">Active rules</span>
        <span className="text-[12px] text-muted">Trigger alerts automatically</span>
      </div>

      <ul className="flex flex-col">
        {rules.map((rule) => {
          const Icon = listIcons[rule.icon];
          return (
            <li key={rule.id} className="flex h-9.25 items-center gap-2.5 border-b border-[#eef0f3] last:border-b-0">
              <Icon className="size-3.75 text-body" strokeWidth={1.75} />
              <span className="flex-1 text-[13px]">{rule.label}</span>
              <Switch
                checked={ruleState[rule.id]}
                label={`Toggle rule: ${rule.label}`}
                onChange={(checked) => setRuleState((prev) => ({ ...prev, [rule.id]: checked }))}
              />
            </li>
          );
        })}
      </ul>
    </Card>
  );
}