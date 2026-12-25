import type { Integration, Member, SettingsForm, Weekday } from "../types/energy";

export const weekdays: Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const buildingTypes = ["Commercial office", "Mixed-use", "Retail mall", "Hotel", "Hospital"];
export const timezones = ["Asia/Jakarta (WIB)", "Asia/Makassar (WITA)", "Asia/Jayapura (WIT)"];
export const tariffPlans = ["PLN B-3 · TM", "PLN B-2 · TR", "PLN I-3 · TM"];
export const roles = ["Admin", "Facilities", "Finance · view only"] as const;

export const tariffRates = { offPeak: 1035, peak: 1553, peakStart: 17, peakEnd: 22, blended: 1500 };

export const members: Member[] = [
  { id: "rina", name: "Rina Prasetyo", email: "rina@aksa.co.id", initials: "RP", gradient: "from-[#fbd86a] to-[#a9c1f5]", isYou: true },
  { id: "joko", name: "Joko Marpaung", email: "joko@aksa.co.id", initials: "JM", gradient: "from-[#f4a3be] to-[#fbd86a]" },
  { id: "andi", name: "Andi Lim", email: "andi@aksa.co.id", initials: "AL", gradient: "from-[#a9c1f5] to-[#c9f0da]" },
  { id: "sari", name: "Sari Wulandari", email: "sari@aksa.co.id", initials: "SW", gradient: "from-[#c9f0da] to-[#fbd86a]" },
];

export const initialSettings: SettingsForm = {
  name: "Menara Aksa",
  type: "Commercial office",
  address: "Jl. Jend. Sudirman Kav. 52, Jakarta",
  floors: "24",
  area: "38,400",
  timezone: "Asia/Jakarta (WIB)",
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  open: "07:00",
  close: "19:00",
  tariff: "PLN B-3 · TM",
  capacity: "1,000",
  alertPct: 95,
  roles: { rina: "Admin", joko: "Facilities", andi: "Facilities", sari: "Finance · view only" },
};

export const integrations: Integration[] = [
  { id: "bms", name: "BMS · BACnet", detail: "412 points synced", icon: "server", connected: true },
  { id: "meters", name: "Smart meters", detail: "Modbus · 48 meters", icon: "gauge", connected: true },
  { id: "solar", name: "Solar inverter", detail: "Live · 126 kW", icon: "sun", connected: true },
  { id: "whatsapp", name: "WhatsApp", detail: "Alerts to on-call", icon: "message", connected: true },
  { id: "slack", name: "Slack", detail: "#facilities channel", icon: "hash", connected: false },
  { id: "calendar", name: "Google Calendar", detail: "Room bookings → occupancy", icon: "calendar", connected: false },
];

export const apiKey = { full: "vt_live_8c1e5b72d94a03f9a", masked: "vt_live_••••••••••••3f9a", created: "2 Nov" };