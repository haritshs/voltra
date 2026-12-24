export type AnomalyStatus = "critical" | "warning" | "info";
export type FloorStatus = "critical" | "high" | "normal";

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