export type AnomalyStatus = "critical" | "warning" | "info";
export type FloorStatus = "critical" | "high" | "normal";
export type FloorLevel = "low" | "normal" | "high" | "critical";
export type KpiTone = "critical" | "warning" | "neutral";
export type ZoneTone = "normal" | "critical" | "warning" | "idle";
export type ZoneIcon = "monitor" | "users" | "coffee" | "server" | "sofa";
export type DeviceIcon = "fan" | "server" | "wind" | "bulb" | "plug";

export type Anomaly = {
  id: string;
  title: string;
  location: string;
  status: AnomalyStatus;
  wasteKw: number | null;
  since: string;
  action: { label: string; primary: boolean };
};

export type FloorLoad = {
  floor: number;
  use: string;
  loadKw: number;
  status: FloorStatus;
};

export type FlowNode = {
  id: string;
  label: string;
  valueKw: number;
  barColor: string;
  linkColor: string;
  danger?: boolean;
};

export type EnergyFlowData = {
  columns: FlowNode[][];
  linkColorFrom: ("source" | "target")[];
};

export type StackFloor = {
  floor: number;
  loadKw: number;
  critical?: boolean;
};

export type FloorKpi = {
  label: string;
  value: string;
  unit: string;
  delta?: { text: string; tone: KpiTone };
};

export type Zone = {
  id: string;
  name: string;
  detail: string;
  loadKw: number;
  tone: ZoneTone;
  icon: ZoneIcon;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type HvacUnit = { id: string; x: number; y: number; alert?: boolean };

export type Device = {
  id: string;
  name: string;
  detail: string;
  powerKw: number;
  icon: DeviceIcon;
  alert?: boolean;
  on: boolean;
};