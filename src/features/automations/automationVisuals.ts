import type { LucideIcon } from "lucide-react";
import { Leaf, Lightbulb, Moon, Sun, Thermometer, Zap } from "lucide-react";
import type { AutomationIcon } from "../../types/energy";

export const automationIcons: Record<AutomationIcon, LucideIcon> = {
  moon: Moon,
  zap: Zap,
  sun: Sun,
  bulb: Lightbulb,
  thermo: Thermometer,
  leaf: Leaf,
};