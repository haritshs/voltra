import type { Device, FloorKpi, HvacUnit, StackFloor, Zone } from "../types/energy";

export const stackFloors: StackFloor[] = [
  { floor: 24, loadKw: 22 },
  { floor: 23, loadKw: 28 },
  { floor: 22, loadKw: 31 },
  { floor: 21, loadKw: 33 },
  { floor: 20, loadKw: 36 },
  { floor: 19, loadKw: 30 },
  { floor: 18, loadKw: 38 },
  { floor: 17, loadKw: 61, critical: true },
  { floor: 16, loadKw: 34 },
  { floor: 15, loadKw: 37 },
  { floor: 14, loadKw: 29 },
  { floor: 13, loadKw: 32 },
  { floor: 12, loadKw: 35 },
  { floor: 11, loadKw: 42 },
  { floor: 10, loadKw: 39 },
  { floor: 9, loadKw: 44 },
  { floor: 8, loadKw: 36 },
  { floor: 7, loadKw: 43 },
  { floor: 6, loadKw: 33 },
  { floor: 5, loadKw: 31 },
  { floor: 4, loadKw: 27 },
  { floor: 3, loadKw: 38 },
  { floor: 2, loadKw: 47 },
  { floor: 1, loadKw: 52 },
];

export const selectedFloor = {
  floor: 17,
  tenant: "Tech tenant",
  subtitle: "Live floor plan · 6 zones · updated 5s ago",
};

export const floorKpis: FloorKpi[] = [
  { label: "Current load", value: "61", unit: "kW", delta: { text: "+38%", tone: "critical" } },
  { label: "Occupancy", value: "6", unit: "/ 120", delta: { text: "after hours", tone: "neutral" } },
  { label: "Avg temperature", value: "22.8", unit: "°C" },
  { label: "Cost today", value: "Rp 1,42", unit: "jt", delta: { text: "+Rp 390rb", tone: "warning" } },
];

export const zones: Zone[] = [
  { id: "A", name: "Zone A", detail: "Open office · 42 seats", loadKw: 18, tone: "normal", icon: "monitor", x: 8, y: 8, w: 330, h: 170 },
  { id: "B", name: "Zone B", detail: "Engineering · 36 seats", loadKw: 24, tone: "critical", icon: "users", x: 494, y: 8, w: 447, h: 170 },
  { id: "C", name: "Zone C", detail: "Meeting rooms", loadKw: 6, tone: "idle", icon: "users", x: 8, y: 186, w: 250, h: 106 },
  { id: "D", name: "Zone D", detail: "Pantry", loadKw: 4, tone: "idle", icon: "coffee", x: 266, y: 186, w: 170, h: 106 },
  { id: "E", name: "Zone E", detail: "Server room", loadKw: 7, tone: "warning", icon: "server", x: 444, y: 186, w: 200, h: 106 },
  { id: "F", name: "Zone F", detail: "Lounge", loadKw: 2, tone: "idle", icon: "sofa", x: 652, y: 186, w: 289, h: 106 },
];

export const core = { label: "Core · lifts", x: 346, y: 8, w: 140, h: 170 };

export const hvacUnits: HvacUnit[] = [
  { id: "AHU-17A", x: 230, y: 96 },
  { id: "AHU-17B", x: 644, y: 126, alert: true },
  { id: "CRAC-17", x: 544, y: 200 },
];

export const zoneAlert = {
  x: 806,
  y: 97,
  title: "AC running · 0 occupants",
  detail: "since 19:30 · AHU-17B",
  calloutX: 755,
  calloutY: 20,
};

export const hourlyLoad = {
  subtitle: "Floor 17 · hourly kW · 158 kWh wasted after hours",
  values: [34, 33, 33, 32, 33, 34, 36, 40, 52, 58, 60, 61, 59, 60, 61, 60, 58, 55, 50, 49, 47, 46, 44, 44],
  baseline: [14, 13, 13, 13, 13, 14, 16, 30, 45, 52, 55, 55, 55, 55, 55, 55, 53, 48, 38, 25, 18, 15, 14, 13],
  nowIndex: 22,
  businessStart: 7,
  businessEnd: 19,
};

export const recommendation = {
  subtitle: "Based on 14 days of Floor 17 data",
  message: "Schedule AHU-17B to shut down at 19:00 on weekdays.",
  impacts: [
    { value: "−24 kW", label: "after hours" },
    { value: "~Rp 420rb", label: "saved / day" },
  ],
};

export const floorDevices: Device[] = [
  { id: "ahu-17b", name: "AHU-17B", detail: "Air handler · Zone B", powerKw: 24, icon: "fan", alert: true, on: true },
  { id: "ahu-17a", name: "AHU-17A", detail: "Air handler · Zone A", powerKw: 12, icon: "fan", on: true },
  { id: "crac-17", name: "CRAC-17", detail: "Server cooling · Zone E", powerKw: 7, icon: "server", on: true },
  { id: "vav", name: "VAV boxes ×8", detail: "Airflow · all zones", powerKw: 5, icon: "wind", on: true },
  { id: "light-b", name: "Lighting · Zone B", detail: "Circuit L-17-04", powerKw: 6, icon: "bulb", alert: true, on: true },
  { id: "plug", name: "Plug loads", detail: "Desks · Zone A–C", powerKw: 4, icon: "plug", on: false },
];