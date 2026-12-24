import type { LucideIcon } from "lucide-react";
import { Flame, Moon, User, WifiOff, Zap } from "lucide-react";
import type { AlertSeverity } from "../../types/energy";

export const severityStyles: Record<AlertSeverity, { label: string; dot: string; text: string; soft: string; strip: string }> = {
  critical: { label: "Critical", dot: "bg-critical-text", text: "text-critical-text", soft: "bg-critical-soft", strip: "bg-critical" },
  warning: { label: "Warning", dot: "bg-[#b7861a]", text: "text-[#b7861a]", soft: "bg-warning-soft", strip: "bg-highlight" },
  info: { label: "Info", dot: "bg-info", text: "text-info", soft: "bg-info-soft", strip: "bg-normal" },
};

export const severityOrder: AlertSeverity[] = ["critical", "warning", "info"];

export const listIcons: Record<"user" | "flame" | "moon" | "wifi-off" | "zap", LucideIcon> = {
  user: User,
  flame: Flame,
  moon: Moon,
  "wifi-off": WifiOff,
  zap: Zap,
};