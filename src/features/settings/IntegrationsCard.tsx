import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { CalendarDays, Check, Copy, Gauge, Hash, KeyRound, MessageCircle, Server, Sun } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { cn } from "../../lib/cn";
import { apiKey, integrations } from "../../data/settings";
import type { IntegrationIcon } from "../../types/energy";

const icons: Record<IntegrationIcon, LucideIcon> = {
  server: Server,
  gauge: Gauge,
  sun: Sun,
  message: MessageCircle,
  hash: Hash,
  calendar: CalendarDays,
};

export function IntegrationsCard({ className }: { className?: string }) {
  const [connected, setConnected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(integrations.map((item) => [item.id, item.connected])),
  );
  const [copied, setCopied] = useState(false);

  const copyKey = async () => {
    await navigator.clipboard.writeText(apiKey.full);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card id="integrations" className={cn("scroll-mt-6 pt-6.5 pb-6", className)}>
      <CardHeader title="Integrations" subtitle="Data sources and notification channels" />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 pt-5">
        {integrations.map((item) => {
          const Icon = icons[item.icon];
          const isConnected = connected[item.id];
          return (
            <div key={item.id} className="flex h-28.25 flex-col rounded-[18px] bg-subtle p-3.5">
              <div className="flex items-center justify-between">
                <span className="flex size-8.5 items-center justify-center rounded-full bg-white">
                  <Icon className="size-4" strokeWidth={1.75} />
                </span>
                {isConnected ? (
                  <span className="flex h-4.5 items-center gap-1.5 rounded-full bg-online-soft pr-2.5 pl-2 text-[11px] text-online">
                    <span className="size-1.5 rounded-full bg-current" />
                    Connected
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConnected((prev) => ({ ...prev, [item.id]: true }))}
                    className="h-4.5 rounded-full bg-ink px-2.5 text-[11px] text-white hover:bg-ink/85"
                  >
                    Connect
                  </button>
                )}
              </div>
              <span className="mt-auto text-[13.5px]">{item.name}</span>
              <span className="text-[11.5px] text-muted">{item.detail}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex h-13.5 items-center gap-3 rounded-2xl border border-[#e3e5ea] bg-white px-3.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-warning-soft">
          <KeyRound className="size-3.75" strokeWidth={1.75} />
        </span>
        <span className="flex flex-1 flex-col gap-0.5">
          <span className="text-[13px]">API key</span>
          <span className="text-[11.5px] text-muted">
            {apiKey.masked} · created {apiKey.created}
          </span>
        </span>
        <button type="button" onClick={copyKey} className="flex h-7.25 items-center gap-1.5 rounded-full bg-[#f1f2f5] px-3 text-[12px] hover:bg-[#e8eaee]">
          {copied ? <Check className="size-3" strokeWidth={2} /> : <Copy className="size-3" strokeWidth={1.75} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </Card>
  );
}