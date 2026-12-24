import type { DeviceCategory, DeviceDetail, FleetDevice } from "../types/energy";

export const fleet = {
  total: 412,
  floors: 24,
  online: 396,
  alerts: 7,
  offline: 9,
  avgHealth: 92,
  firmwareDue: 14,
  ticketsOpen: 5,
};

export const categories: DeviceCategory[] = [
  { id: "all", label: "All devices", count: 412, icon: "grid", barColor: "#ffffff" },
  { id: "hvac", label: "HVAC", count: 128, icon: "fan", barColor: "#f8d24a" },
  { id: "lighting", label: "Lighting", count: 164, icon: "bulb", barColor: "#f8d24a" },
  { id: "meters", label: "Meters", count: 48, icon: "gauge", barColor: "#a9c1f5" },
  { id: "sensors", label: "Sensors", count: 52, icon: "radar", barColor: "#a9c1f5" },
  { id: "elevators", label: "Elevators", count: 8, icon: "lift", barColor: "#d5d9e1" },
  { id: "solar", label: "Solar & storage", count: 12, icon: "sun", barColor: "#a9c1f5" },
];

export const devices: FleetDevice[] = [
  { id: "HV-17B-02", name: "AHU-17B", type: "Air handler", category: "hvac", location: "Floor 17 · Zone B", status: "alert", power: "24.1 kW", health: 61, lastSeen: "now", icon: "fan", on: true },
  { id: "CH-B2-01", name: "Chiller CH-01", type: "Chiller", category: "hvac", location: "B2 · Plant room", status: "warning", power: "186 kW", health: 74, lastSeen: "now", icon: "snowflake", on: true },
  { id: "LT-09-03", name: "Lighting L-09-E", type: "Lighting", category: "lighting", location: "Floor 9 · East", status: "warning", power: "14 kW", health: 88, lastSeen: "now", icon: "bulb", on: true },
  { id: "HV-17A-01", name: "AHU-17A", type: "Air handler", category: "hvac", location: "Floor 17 · Zone A", status: "online", power: "12 kW", health: 93, lastSeen: "now", icon: "fan", on: true },
  { id: "MT-00-01", name: "Main meter", type: "Meter", category: "meters", location: "Ground · MDB", status: "online", power: "842 kW", health: 99, lastSeen: "now", icon: "gauge", on: true },
  { id: "EL-03", name: "Lift 3", type: "Elevator", category: "elevators", location: "Core · Shaft 3", status: "online", power: "18 kW", health: 90, lastSeen: "2m", icon: "lift", on: true },
  { id: "PV-RF-01", name: "Solar array", type: "Solar", category: "solar", location: "Rooftop", status: "online", power: "−126 kW", health: 96, lastSeen: "now", icon: "sun", on: true },
  { id: "SN-12-07", name: "Sensor S-12-07", type: "Occupancy", category: "sensors", location: "Floor 12 · North", status: "offline", power: "—", health: null, lastSeen: "3h ago", icon: "radar", on: false },
  { id: "VV-05-02", name: "VAV V-05-02", type: "VAV box", category: "hvac", location: "Floor 5 · West", status: "online", power: "0.6 kW", health: 95, lastSeen: "now", icon: "fan", on: true },
  { id: "BT-B1-01", name: "Battery BESS-1", type: "Storage", category: "solar", location: "B1 · Energy room", status: "online", power: "+40 kW", health: 97, lastSeen: "now", icon: "battery", on: true },
];

export const deviceDetails: Record<string, DeviceDetail> = {
  "HV-17B-02": {
    alert: {
      title: "Running after hours",
      message: "0 occupants in Zone B since 19:30 · ~Rp 36rb/hour wasted",
    },
    livePowerKw: 24.1,
    delta: "+24 kW vs schedule",
    history: [3, 3, 3, 3, 4.1, 4.1, 5.3, 13.5, 19.3, 21.7, 22.9, 24, 22.9, 24, 24, 22.9, 21.7, 20.5, 21.7, 24, 24, 24, 24, 24.1],
    afterHoursFrom: 19,
    stats: [
      { label: "Supply air", value: "14.2", unit: "°C" },
      { label: "Fan speed", value: "82", unit: "%" },
      { label: "Runtime today", value: "18h 40m" },
      { label: "Filter life", value: "37", unit: "%", warning: true },
    ],
    setpoint: 23,
    maintenance: { title: "Filter replacement due", detail: "Next service · 14 Jan 2027" },
  },
};