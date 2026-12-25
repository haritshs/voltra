import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Bell, Building2, Code, CreditCard, Plug, Settings, Shield, Users, Zap } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { cn } from "../../lib/cn";

type NavItem = { id: string; label: string; icon: LucideIcon; target?: string; badge?: string };

const groups: { title: string; items: NavItem[] }[] = [
  {
    title: "WORKSPACE",
    items: [
      { id: "general", label: "General", icon: Settings },
      { id: "building", label: "Building & tariffs", icon: Building2, target: "building-profile" },
      { id: "team", label: "Team & roles", icon: Users, target: "team-roles" },
      { id: "billing", label: "Billing & plan", icon: CreditCard },
    ],
  },
  {
    title: "PLATFORM",
    items: [
      { id: "alerts", label: "Alerts & notifications", icon: Bell },
      { id: "integrations", label: "Integrations", icon: Plug, target: "integrations", badge: "2 new" },
      { id: "api", label: "API & webhooks", icon: Code },
      { id: "security", label: "Security & SSO", icon: Shield },
    ],
  },
];

export function SettingsNav({ className }: { className?: string }) {
  const [active, setActive] = useState("building");

  const select = (item: NavItem) => {
    setActive(item.id);
    if (item.target) document.getElementById(item.target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Card className={cn("gap-6 px-4.75 pt-6 pb-4.75", className)}>
      {groups.map((group) => (
        <nav key={group.title} aria-label={group.title} className="flex flex-col gap-1">
          <span className="px-2.5 pb-2 text-[11px] tracking-wide text-faint">{group.title}</span>
          {group.items.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === active;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => select(item)}
                className={cn(
                  "flex h-9.25 items-center gap-2.5 rounded-[14px] px-2.5 text-left text-[13.5px] transition-colors",
                  isActive ? "bg-ink text-white" : "hover:bg-subtle",
                )}
              >
                <Icon className="size-4" strokeWidth={1.75} />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="rounded-full bg-highlight px-1.75 py-px text-[10.5px] font-medium text-ink">{item.badge}</span>
                )}
              </button>
            );
          })}
        </nav>
      ))}

      <div className="mt-auto flex flex-col gap-2 rounded-[18px] bg-linear-130 from-[#fad36a] via-[#f8e7bc] to-[#c6d5f8] p-4">
        <span className="flex items-center gap-1.5 text-sm">
          <Zap className="size-3.75" strokeWidth={1.75} />
          Voltra Pro
        </span>
        <span className="text-[11.5px] text-[#5c553f]">1 of 3 buildings · 412 of 1,000 devices</span>
        <button type="button" className="mt-1 h-7.25 w-fit rounded-full bg-white/85 px-3 text-[12px] hover:bg-white">
          Manage plan
        </button>
      </div>
    </Card>
  );
}