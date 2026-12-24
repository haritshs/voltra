import type { LucideIcon } from "lucide-react";
import { ArrowUpDown, BatteryCharging, Fan, Gauge, LayoutGrid, Lightbulb, Radar, Snowflake, Sun } from "lucide-react";
import type { DeviceKind, DeviceStatus } from "../../types/energy";

export const deviceIcons: Record<DeviceKind, LucideIcon> = {
  grid: LayoutGrid,
  fan: Fan,
  snowflake: Snowflake,
  bulb: Lightbulb,
  gauge: Gauge,
  radar: Radar,
  lift: ArrowUpDown,
  sun: Sun,
  battery: BatteryCharging,
};

export const statusStyles: Record<DeviceStatus, { label: string; chip: string }> = {
  alert: { label: "Alert", chip: "bg-critical-soft text-critical-text" },
  warning: { label: "Warning", chip: "bg-warning-soft text-warning" },
  online: { label: "Online", chip: "bg-online-soft text-online" },
  offline: { label: "Offline", chip: "bg-[#f1f2f5] text-body" },
};

export function healthColor(health: number | null) {
  if (health === null) return "bg-[#d5d9e1]";
  if (health >= 85) return "bg-good";
  if (health >= 70) return "bg-highlight";
  return "bg-critical";
}