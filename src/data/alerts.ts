import type { AlertDetail, AlertItem, AlertSeverity, Person, ViewId } from "../types/energy";

export const currentUser = "RP";

export const people: Record<string, Person> = {
  RP: { initials: "RP", name: "Rina Prasetyo", role: "On-call · Facilities" },
  AL: { initials: "AL", name: "Ari Lukman", role: "Energy engineer" },
  JM: { initials: "JM", name: "Jessica Maharani", role: "Facilities" },
};

export const hourlyAlerts: AlertSeverity[][] = [
  ["info", "warning"], ["info"], [], ["info"], [], ["warning"],
  ["info"], ["info", "warning"], ["info", "info"], ["info", "warning"], ["info"], ["info", "info", "warning"],
  ["info"], ["warning", "critical"], ["info", "critical"], ["warning"], ["info"], [],
  ["warning"], ["critical"], ["warning"], [], [], [],
];

export const views: { id: ViewId; label: string; icon: "user" | "flame" | "moon" | "wifi-off" }[] = [
  { id: "mine", label: "Assigned to me", icon: "user" },
  { id: "critical", label: "Critical only", icon: "flame" },
  { id: "after-hours", label: "After-hours waste", icon: "moon" },
  { id: "offline", label: "Offline devices", icon: "wifi-off" },
];

export const rules = [
  { id: "peak", label: "Peak load > 95% of limit", icon: "zap", on: true },
  { id: "hvac-night", label: "HVAC on after 19:00", icon: "moon", on: true },
  { id: "offline", label: "Device offline > 30 min", icon: "wifi-off", on: true },
  { id: "baseline", label: "Floor > 30% above baseline", icon: "flame", on: false },
] as const;

export const alerts: AlertItem[] = [
  { id: "AL-2291", severity: "critical", title: "AC running after hours", description: "0 occupants since 19:30 · 24 kW above schedule", location: "Floor 17 · Zone B", device: "AHU-17B", time: "19:30", icon: "fan", assignee: "RP", tags: ["after-hours"], state: "open" },
  { id: "AL-2284", severity: "critical", title: "Peak load at 97% of limit", description: "Building hit 968 kW against a 1,000 kW contract limit", location: "Main meter", device: "MT-00-01", time: "14:00", icon: "gauge", assignee: null, tags: [], state: "open" },
  { id: "AL-2279", severity: "critical", title: "Chiller COP drop", description: "Efficiency down 18% vs last week · check refrigerant", location: "B2 · Plant room", device: "CH-01", time: "13:05", icon: "snowflake", assignee: "AL", tags: [], state: "open" },
  { id: "AL-2295", severity: "warning", title: "Sensor offline", description: "No data for 3 hours · occupancy unknown on Floor 12", location: "Floor 12 · North", device: "SN-12-07", time: "20:05", icon: "radar", assignee: null, tags: ["offline"], state: "open" },
  { id: "AL-2276", severity: "warning", title: "Lights on in empty zone", description: "14 kW lighting load with no motion for 2 hours", location: "Floor 9 · East", device: "LT-09-03", time: "12:40", icon: "bulb", assignee: "JM", tags: ["after-hours"], state: "open" },
  { id: "AL-2270", severity: "info", title: "Solar output above forecast", description: "Generating 12% more than forecast · battery charging", location: "Rooftop", device: "PV-RF-01", time: "11:30", icon: "sun", assignee: "AL", tags: [], state: "open" },
];

export const alertDetails: Record<string, AlertDetail> = {
  "AL-2291": {
    openFor: "3h 28m",
    impacts: [
      { label: "Excess load", value: "24", unit: "kW" },
      { label: "Wasted", value: "84", unit: "kWh" },
      { label: "Cost so far", value: "126", unit: "rb", prefix: "Rp" },
    ],
    fix: {
      text: "Turn off AHU-17B now and schedule a 19:00 shutdown on weekdays.",
      saving: "Saves ~Rp 420rb/day",
    },
    activity: [
      { title: "Detected by Voltra", detail: "HVAC on with 0 occupants in Zone B", time: "19:30", tone: "critical" },
      { title: "Notified Rina Prasetyo", detail: "On-call · via app & WhatsApp", time: "19:31" },
      { title: "Reminder sent", detail: "No acknowledgement after 1 hour", time: "20:30" },
      { title: "Still active · 3h 28m", detail: "Auto-escalates to supervisor at 23:30", time: "Now", tone: "pending" },
    ],
  },
};