import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Coffee, Fan, Monitor, Server, Sofa, Users } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { OpenButton } from "../../components/ui/OpenButton";
import { Segmented } from "../../components/ui/Segmented";
import { cn } from "../../lib/cn";
import type { FloorKpi, HvacUnit, KpiTone, Zone, ZoneIcon, ZoneTone } from "../../types/energy";

const PLAN_W = 949;
const PLAN_H = 300;

function box(x: number, y: number, w?: number, h?: number) {
  return {
    left: `${(x / PLAN_W) * 100}%`,
    top: `${(y / PLAN_H) * 100}%`,
    width: w === undefined ? undefined : `${(w / PLAN_W) * 100}%`,
    height: h === undefined ? undefined : `${(h / PLAN_H) * 100}%`,
  };
}

const zoneStyles: Record<ZoneTone, string> = {
  normal: "border-normal bg-[#e6edfd]",
  critical: "border-critical bg-[#fde4e1]",
  warning: "border-highlight bg-warning-soft",
  idle: "border-[#d5d9e1] bg-canvas",
};

const zoneIcons: Record<ZoneIcon, LucideIcon> = {
  monitor: Monitor,
  users: Users,
  coffee: Coffee,
  server: Server,
  sofa: Sofa,
};

const kpiTones: Record<KpiTone, string> = {
  critical: "bg-critical-soft text-critical-text",
  warning: "bg-warning-soft text-[#b7861a]",
  neutral: "bg-[#f1f2f5] text-body",
};

type Layer = "energy" | "temperature" | "occupancy";

const layerOptions: { value: Layer; label: string }[] = [
  { value: "energy", label: "Energy" },
  { value: "temperature", label: "Temperature" },
  { value: "occupancy", label: "Occupancy" },
];

type FloorPlanCardProps = {
  floor: number;
  tenant: string;
  subtitle: string;
  kpis: FloorKpi[];
  zones: Zone[];
  core: { label: string; x: number; y: number; w: number; h: number };
  hvacUnits: HvacUnit[];
  alert: { x: number; y: number; title: string; detail: string; calloutX: number; calloutY: number };
};

export function FloorPlanCard({ floor, tenant, subtitle, kpis, zones, core, hvacUnits, alert }: FloorPlanCardProps) {
  const [layer, setLayer] = useState<Layer>("energy");

  return (
    <Card className="pt-6.5 pb-6">
      <CardHeader
        title={
          <span className="flex items-center gap-2.5">
            Floor {floor}
            <span className="rounded-full bg-[#f1f2f5] px-2.25 py-0.75 text-[11.5px] text-body">{tenant}</span>
            <span className="rounded-full bg-critical px-2.25 py-0.75 text-[11.5px] text-white">Critical</span>
          </span>
        }
        subtitle={subtitle}
        action={
          <div className="flex items-center gap-2">
            <Segmented options={layerOptions} value={layer} onChange={setLayer} className="bg-[#f1f2f5] p-0.75" />
            <OpenButton />
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 pt-4.5 pb-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="flex flex-col gap-1 rounded-2xl bg-subtle px-4 py-3">
            <span className="text-[11.5px] text-muted">{kpi.label}</span>
            <span className="flex items-center gap-2">
              <span className="flex items-baseline gap-0.5">
                <span className="text-[22px] leading-7">{kpi.value}</span>
                <span className="text-[12px] font-light text-faint">{kpi.unit}</span>
              </span>
              {kpi.delta && (
                <span className={cn("rounded-full px-1.75 py-0.5 text-[10.5px] font-medium", kpiTones[kpi.delta.tone])}>
                  {kpi.delta.text}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>

      <div className="-mx-1 overflow-x-auto px-1">
        <div className="min-w-[720px]">
          <div className="relative aspect-[949/300] rounded-[20px] bg-subtle">
            {zones.map((zone) => {
              const Icon = zoneIcons[zone.icon];
              return (
                <div
                  key={zone.id}
                  className={cn("absolute flex flex-col justify-between rounded-2xl border-[1.5px] px-3.5 py-3", zoneStyles[zone.tone])}
                  style={box(zone.x, zone.y, zone.w, zone.h)}
                >
                  <div className="flex flex-col gap-0.75">
                    <span className="flex items-center gap-1.75 text-[12.5px] font-medium">
                      <Icon className="size-3.5" strokeWidth={1.75} />
                      {zone.name}
                    </span>
                    <span className="text-[11px] text-secondary">{zone.detail}</span>
                  </div>
                  <span className="flex items-baseline gap-0.5">
                    <span className={cn("text-[20px] leading-6", zone.tone === "critical" && "text-critical-text")}>
                      {zone.loadKw}
                    </span>
                    <span className="text-[11px] font-light text-muted">kW</span>
                  </span>
                </div>
              );
            })}

            <div
              className="absolute flex items-center justify-center rounded-2xl bg-[repeating-linear-gradient(135deg,#e9ebef_0,#e9ebef_6px,#e1e4e9_6px,#e1e4e9_8px)] text-[11.5px] text-muted"
              style={box(core.x, core.y, core.w, core.h)}
            >
              {core.label}
            </div>

            {hvacUnits.map((unit) => (
              <span
                key={unit.id}
                className="absolute flex h-7.5 items-center gap-1.5 rounded-full bg-white py-1 pr-2.5 pl-1 text-[11px] shadow-sm"
                style={box(unit.x, unit.y)}
              >
                <span
                  className={cn(
                    "flex size-5.5 items-center justify-center rounded-full text-white",
                    unit.alert ? "bg-critical-text" : "bg-ink",
                  )}
                >
                  <Fan className="size-3" strokeWidth={2} />
                </span>
                {unit.id}
              </span>
            ))}

            <span className="absolute -translate-x-1/2 -translate-y-1/2" style={box(alert.x, alert.y)}>
              <span className="absolute -inset-2.25 animate-ping rounded-full bg-critical/40" />
              <span className="relative block size-3 rounded-full border-2 border-white bg-critical-text" />
            </span>

            <div className="absolute flex flex-col gap-0.5 rounded-xl bg-ink px-3 py-2" style={box(alert.calloutX, alert.calloutY)}>
              <span className="text-[12px] font-medium text-white">{alert.title}</span>
              <span className="text-[10.5px] text-faint">{alert.detail}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}