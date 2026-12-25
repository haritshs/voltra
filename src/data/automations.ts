import type { Automation, AutomationFlow } from "../types/energy";

export const automationStats = {
  total: 18,
  active: 15,
  runsToday: 142,
  runsDelta: "+12",
  energySaved: "9.6",
  energyDelta: "+14%",
  moneySaved: "Rp 38",
  moneyDelta: "+Rp 9 jt",
  successRate: "99.3",
  dailySavingsJt: [1.35, 1.6, 1.45, 1.8, 1.7, 1, 0.9, 1.9, 2.05, 1.8, 2.15, 1.9, 1.15, 1, 2.05, 2.25, 2.15, 2.35, 2.05, 1.25, 1.15, 2.5],
};

export const automations: Automation[] = [
  { id: "hvac-night", name: "After-hours HVAC shutdown", trigger: "Weekdays · 19:00", stats: "22 runs · Rp 12,4 jt saved", category: "energy", icon: "moon", on: true },
  { id: "peak", name: "Peak shaving", trigger: "Load above 950 kW", stats: "6 runs · Rp 8,1 jt saved", category: "energy", icon: "zap", on: true },
  { id: "solar", name: "Solar-first battery charging", trigger: "Solar exceeds building load", stats: "31 runs · Rp 6,7 jt saved", category: "energy", icon: "sun", on: true },
  { id: "lights", name: "Empty-zone lighting off", trigger: "No motion for 20 min", stats: "64 runs · Rp 4,2 jt saved", category: "energy", icon: "bulb", on: true },
  { id: "precool", name: "Pre-cool before office hours", trigger: "Weekdays · 06:30", stats: "22 runs · Rp 2,9 jt saved", category: "comfort", icon: "thermo", on: true },
  { id: "weekend", name: "Weekend Eco mode", trigger: "Sat–Sun · all day", stats: "Paused since 14 Dec", category: "energy", icon: "leaf", on: false },
];

export const flows: Record<string, AutomationFlow> = {
  "hvac-night": {
    subtitle: "Energy · created by Rina P. · last run today 19:00 · Rp 12,4 jt saved this month",
    nodes: [
      { id: "schedule", kind: "trigger", title: "Schedule", detail: "Weekdays at 19:00", icon: "clock", x: 24, y: 78 },
      { id: "occupancy", kind: "if", title: "Occupancy below 5%", detail: "For 15 min in any zone", icon: "users", x: 286, y: 78 },
      { id: "load", kind: "and", title: "Load above baseline", detail: "More than 20% · floors 1–24", icon: "gauge", x: 548, y: 78 },
      { id: "hvac-off", kind: "then", title: "Turn off HVAC", detail: "AHUs in empty zones only", icon: "power", x: 810, y: 78 },
      { id: "notify", kind: "then", title: "Notify on-call", detail: "App + WhatsApp · Rina P.", icon: "bell", x: 1072, y: 78 },
      { id: "eco", kind: "else", title: "Switch to Eco mode", detail: "Setpoint 26°C · fan auto", icon: "leaf", x: 286, y: 308 },
    ],
    edges: [
      { from: "schedule", to: "occupancy" },
      { from: "occupancy", to: "load", label: "Yes" },
      { from: "load", to: "hvac-off", addStep: true },
      { from: "hvac-off", to: "notify", addStep: true },
      { from: "occupancy", to: "eco", label: "No" },
    ],
    addActionAt: { x: 1122, y: 308, after: "notify" },
    estimate: "−24 kW after hours · ~Rp 420rb/day",
    runs: [
      { day: "Mon 15", result: "52 kWh saved" },
      { day: "Tue 16", result: "61 kWh saved" },
      { day: "Wed 17", result: "58 kWh saved" },
      { day: "Thu 18", result: "49 kWh saved" },
      { day: "Fri 19", result: "64 kWh saved" },
      { day: "Mon 22 · 19:00", result: "Running · 3 AHUs off", running: true },
    ],
  },
};