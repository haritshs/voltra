import type { Anomaly, EnergyFlowData, FloorLoad } from "../types/energy";

export const currentLoad = {
  valueKw: 842,
  deltaPct: -6,
  deltaKw: -54,
  peakLimitKw: 1000,
  breakdown: [
    { label: "HVAC", valueKw: 405, color: "#f5c33b" },
    { label: "Other systems", valueKw: 437, color: "#d5d8de" },
  ],
};

export const energyCost = {
  todayJt: 13.8,
  deltaPct: -4,
  yesterdayJt: 14.4,
  ratePerKwh: 1500,
  days: ["M", "T", "W", "T", "F", "S", "S"],
  weekJt: [12.6, 13.9, 14.3, 14.2, 14.4, 13.8, 11.9],
  todayIndex: 5,
};

export const flowTotals = [
  { value: "9,214", unit: "kWh", label: "Consumed today", trend: "up" },
  { value: "126", unit: "kW", label: "Solar generation", trend: "up" },
  { value: "6.4", unit: "t", label: "CO₂ emitted today", trend: "down" },
] as const;

export const energyFlow: EnergyFlowData = {
  linkColorFrom: ["source", "target"],
  columns: [
    [
      { id: "grid", label: "Grid", valueKw: 716, barColor: "#8fb0f5", linkColor: "rgba(169,193,245,0.32)" },
      { id: "solar", label: "Solar", valueKw: 126, barColor: "#f5c33b", linkColor: "rgba(247,211,107,0.38)" },
    ],
    [
      { id: "hvac", label: "HVAC", valueKw: 404, barColor: "#f5c33b", linkColor: "" },
      { id: "lighting", label: "Lighting", valueKw: 185, barColor: "#f5c33b", linkColor: "" },
      { id: "elevators", label: "Elevators", valueKw: 101, barColor: "#a9c1f5", linkColor: "" },
      { id: "plug", label: "Plug loads", valueKw: 93, barColor: "#a9c1f5", linkColor: "" },
      { id: "other", label: "Other", valueKw: 59, barColor: "#d5d8de", linkColor: "" },
    ],
    [
      { id: "efficient", label: "Efficient use", valueKw: 731, barColor: "#8fb0f5", linkColor: "rgba(213,217,225,0.42)" },
      { id: "waste", label: "Waste detected", valueKw: 111, barColor: "#f28b82", linkColor: "rgba(243,164,155,0.5)", danger: true },
    ],
  ],
};

export const anomalies: Anomaly[] = [
  { id: "AN-1742", title: "AC after hours", location: "Floor 17 · Zone B", status: "critical", wasteKw: 61, since: "19:30", action: { label: "Turn off", primary: true } },
  { id: "AN-1739", title: "Chiller COP drop", location: "B2 · Plant room", status: "warning", wasteKw: 28, since: "13:05", action: { label: "Create ticket", primary: false } },
  { id: "AN-1736", title: "Lights in empty zone", location: "Floor 9 · East", status: "warning", wasteKw: 14, since: "12:40", action: { label: "Turn off", primary: true } },
  { id: "AN-1731", title: "Peak at 97% of limit", location: "Main meter", status: "info", wasteKw: null, since: "14:00", action: { label: "View", primary: false } },
];

export const insight = {
  updated: "Updated 2 mins ago",
  tag: "Floor 17",
  message: "Floor 17 is running 38% above baseline - AC left on after hours.",
  saving: "Save ~Rp 2,1 jt/day with Eco mode",
};

export const floorLoads: FloorLoad[] = [
  { floor: 17, use: "Tech tenant", loadKw: 61, status: "critical" },
  { floor: 1, use: "Lobby & retail", loadKw: 52, status: "high" },
  { floor: 2, use: "Food court", loadKw: 47, status: "high" },
  { floor: 9, use: "Open office", loadKw: 44, status: "normal" },
  { floor: 7, use: "Open office", loadKw: 43, status: "normal" },
  { floor: 11, use: "Open office", loadKw: 42, status: "normal" },
];