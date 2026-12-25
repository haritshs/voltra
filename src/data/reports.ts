import type { ReportKpi, ReportSchedule, ReportTemplate, SystemShare, TenantCost } from "../types/energy";

export const reports: ReportTemplate[] = [
  { id: "monthly", name: "Monthly energy summary", meta: "Monthly · PDF · 12 pages", last: "1 Dec", icon: "file" },
  { id: "esg", name: "Carbon & ESG report", meta: "Quarterly · PDF · GHG Scope 2", last: "1 Oct", icon: "leaf" },
  { id: "tenant", name: "Tenant cost allocation", meta: "Monthly · Excel · 14 tenants", last: "1 Dec", icon: "receipt" },
  { id: "waste", name: "After-hours waste", meta: "Weekly · PDF · by floor", last: "Mon", icon: "moon" },
  { id: "peak", name: "Peak demand analysis", meta: "Monthly · PDF · 15-min data", last: "1 Dec", icon: "trend" },
  { id: "solar", name: "Solar & storage", meta: "Monthly · PDF · PV + BESS", last: "1 Dec", icon: "sun" },
];

export const schedules: ReportSchedule[] = [
  { id: "monthly", name: "Monthly energy summary", to: "Board, Finance", next: "1 Jan · 08:00" },
  { id: "waste", name: "After-hours waste", to: "Facilities team", next: "Mon 28 Dec · 07:00" },
  { id: "tenant", name: "Tenant cost allocation", to: "14 tenants", next: "2 Jan · 09:00" },
];

export const monthlyReport = {
  title: "Monthly Energy Summary",
  subtitle: "Menara Aksa · December 2026 · generated 22 Dec, 16:05",
  kpis: [
    { label: "Consumption", value: "276", unit: "MWh", delta: "−8% vs Nov" },
    { label: "Energy cost", value: "Rp 412", unit: "jt", delta: "−6% vs Nov" },
    { label: "Carbon", value: "191", unit: "t CO₂", delta: "−11% vs Nov" },
    { label: "Saved by automations", value: "Rp 38", unit: "jt", delta: "+Rp 9 jt" },
  ] as ReportKpi[],
  trend: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    mwh: [312, 295, 319, 322, 331, 314, 310, 314, 305, 298, 300, 276],
    target: 300,
    currentIndex: 11,
  },
  systems: [
    { label: "HVAC", mwh: 132, color: "#f5c33b" },
    { label: "Lighting", mwh: 61, color: "#f8d24a" },
    { label: "Elevators", mwh: 33, color: "#a9c1f5" },
    { label: "Plug loads", mwh: 30, color: "#c9d6f7" },
    { label: "Other", mwh: 20, color: "#d5d9e1" },
  ] as SystemShare[],
  tenants: [
    { name: "Tech tenant", detail: "Floors 15–18", costJt: 96 },
    { name: "Common areas", detail: "Lobby · lifts · parking", costJt: 84 },
    { name: "Bank", detail: "Floors 19–22", costJt: 74 },
    { name: "Food court", detail: "Floor 2", costJt: 58 },
    { name: "Retail", detail: "Floor 1", costJt: 52 },
  ] as TenantCost[],
  tenantCount: 14,
  totalCostJt: 412,
  highlights: {
    headline: "Consumption fell 8% — the lowest month of 2026.",
    points: [
      "Eco mode on floors 9–17 saved Rp 38 jt",
      "Floor 17 still drives 31% of after-hours waste",
      "Peak hit 97% of limit once (Dec 14, 14:00)",
    ],
  },
};

export const exportSections = [
  { id: "summary", label: "Executive summary", on: true },
  { id: "trend", label: "Consumption trend", on: true },
  { id: "systems", label: "Breakdown by system", on: true },
  { id: "tenants", label: "Tenant cost allocation", on: true },
  { id: "esg", label: "Carbon & ESG appendix", on: false },
];

export const defaultRecipients = ["Board", "Finance", "Facilities"];

export type MonthlyReport = typeof monthlyReport;