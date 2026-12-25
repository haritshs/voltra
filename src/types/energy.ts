export type AnomalyStatus = "critical" | "warning" | "info";
export type FloorStatus = "critical" | "high" | "normal";
export type FloorLevel = "low" | "normal" | "high" | "critical";
export type KpiTone = "critical" | "warning" | "neutral";
export type ZoneTone = "normal" | "critical" | "warning" | "idle";
export type ZoneIcon = "monitor" | "users" | "coffee" | "server" | "sofa";
export type DeviceIcon = "fan" | "server" | "wind" | "bulb" | "plug";
export type StatusFilter = "all" | "alerts" | "offline" | "online";
export type AlertSeverity = "critical" | "warning" | "info";
export type AlertState = "open" | "acknowledged" | "resolved";
export type AlertTag = "after-hours" | "offline";
export type ViewId = "mine" | "critical" | "after-hours" | "offline";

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

export type DeviceStatus = "alert" | "warning" | "online" | "offline";
export type DeviceKind = "grid" | "fan" | "snowflake" | "bulb" | "gauge" | "radar" | "lift" | "sun" | "battery";
export type CategoryId = "all" | "hvac" | "lighting" | "meters" | "sensors" | "elevators" | "solar";

export type DeviceCategory = {
  id: CategoryId;
  label: string;
  count: number;
  icon: DeviceKind;
  barColor: string;
};

export type FleetDevice = {
  id: string;
  name: string;
  type: string;
  category: Exclude<CategoryId, "all">;
  location: string;
  status: DeviceStatus;
  power: string;
  health: number | null;
  lastSeen: string;
  icon: DeviceKind;
  on: boolean;
};

export type DeviceStat = { label: string; value: string; unit?: string; warning?: boolean };

export type DeviceDetail = {
  alert?: { title: string; message: string };
  livePowerKw: number;
  delta: string;
  history: number[];
  afterHoursFrom: number;
  stats: DeviceStat[];
  setpoint: number;
  maintenance?: { title: string; detail: string };
};

export type Person = { initials: string; name: string; role: string };

export type AlertItem = {
  id: string;
  severity: AlertSeverity;
  title: string;
  description: string;
  location: string;
  device: string;
  time: string;
  icon: DeviceKind;
  assignee: string | null;
  tags: AlertTag[];
  state: AlertState;
};

export type ActivityEvent = {
  title: string;
  detail: string;
  time: string;
  tone?: "critical" | "pending";
};

export type AlertDetail = {
  openFor: string;
  impacts: { label: string; value: string; unit: string; prefix?: string }[];
  fix: { text: string; saving: string };
  activity: ActivityEvent[];
};

export type ReportIcon = "file" | "leaf" | "receipt" | "moon" | "trend" | "sun";
export type ExportFormat = "pdf" | "excel" | "csv";

export type ReportTemplate = { id: string; name: string; meta: string; last: string; icon: ReportIcon };
export type ReportSchedule = { id: string; name: string; to: string; next: string };
export type ReportKpi = { label: string; value: string; unit: string; delta: string };
export type SystemShare = { label: string; mwh: number; color: string };
export type TenantCost = { name: string; detail: string; costJt: number };

export type AutomationIcon = "moon" | "zap" | "sun" | "bulb" | "thermo" | "leaf";
export type AutomationFilter = "all" | "energy" | "comfort" | "paused";

export type Automation = {
  id: string;
  name: string;
  trigger: string;
  stats: string;
  category: "energy" | "comfort";
  icon: AutomationIcon;
  on: boolean;
};

export type FlowNodeKind = "trigger" | "if" | "and" | "then" | "else";
export type FlowNodeIcon = "clock" | "users" | "gauge" | "power" | "bell" | "leaf";

export type FlowStep = {
  id: string;
  kind: FlowNodeKind;
  title: string;
  detail: string;
  icon: FlowNodeIcon;
  x: number;
  y: number;
};

export type FlowEdge = {
  from: string;
  to: string;
  label?: "Yes" | "No";
  addStep?: boolean;
};

export type AutomationFlow = {
  subtitle: string;
  nodes: FlowStep[];
  edges: FlowEdge[];
  addActionAt: { x: number; y: number; after: string };
  estimate: string;
  runs: { day: string; result: string; running?: boolean }[];
};

export type Weekday = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
export type Role = "Admin" | "Facilities" | "Finance · view only";

export type SettingsForm = {
  name: string;
  type: string;
  address: string;
  floors: string;
  area: string;
  timezone: string;
  days: Weekday[];
  open: string;
  close: string;
  tariff: string;
  capacity: string;
  alertPct: number;
  roles: Record<string, Role>;
};

export type SettingsErrors = Partial<Record<keyof SettingsForm, string>>;

export type Member = { id: string; name: string; email: string; initials: string; gradient: string; isYou?: boolean };

export type IntegrationIcon = "server" | "gauge" | "sun" | "message" | "hash" | "calendar";
export type Integration = { id: string; name: string; detail: string; icon: IntegrationIcon; connected: boolean };