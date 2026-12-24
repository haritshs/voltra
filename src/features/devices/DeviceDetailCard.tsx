import { useState } from "react";
import { Minus, MousePointerClick, Plus, Power, TriangleAlert, Wrench, X } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { IconButton } from "../../components/ui/IconButton";
import { Segmented } from "../../components/ui/Segmented";
import { Switch } from "../../components/ui/Switch";
import { cn } from "../../lib/cn";
import type { DeviceDetail, DeviceStat, FleetDevice } from "../../types/energy";
import { DeviceStatusChip } from "./DeviceStatusChip";
import { deviceIcons } from "./deviceVisuals";
import { Sparkline } from "./Sparkline";

type Mode = "cool" | "fan" | "eco";

const modeOptions: { value: Mode; label: string }[] = [
  { value: "cool", label: "Cool" },
  { value: "fan", label: "Fan" },
  { value: "eco", label: "Eco" },
];

type DeviceDetailCardProps = {
  device: FleetDevice | null;
  detail?: DeviceDetail;
  isOn: boolean;
  onPowerChange: (on: boolean) => void;
  onClose: () => void;
  className?: string;
};

function StatTile({ stat }: { stat: DeviceStat }) {
  return (
    <div className="flex flex-col gap-0.75 rounded-[14px] bg-subtle px-3 py-2.5">
      <span className="text-[11px] text-muted">{stat.label}</span>
      <span className="flex items-baseline gap-0.5">
        <span className={cn("text-[18px] leading-[23px]", stat.warning && "text-warning")}>{stat.value}</span>
        {stat.unit && <span className="text-[11px] font-light text-faint">{stat.unit}</span>}
      </span>
    </div>
  );
}

export function DeviceDetailCard({ device, detail, isOn, onPowerChange, onClose, className }: DeviceDetailCardProps) {
  const [setpoint, setSetpoint] = useState(detail?.setpoint ?? 23);
  const [mode, setMode] = useState<Mode>("cool");

  const cardClass = cn("gap-4 bg-white/88 px-6.5 pt-6 pb-5.5", className);

  if (!device) {
    return (
      <Card className={cn(cardClass, "items-center justify-center text-center")}>
        <span className="flex size-12 items-center justify-center rounded-full bg-chip">
          <MousePointerClick className="size-5" strokeWidth={1.75} />
        </span>
        <p className="text-[19px]">Select a device</p>
        <p className="max-w-60 text-[12.5px] text-muted">Click a row in the table to see live power, stats and controls.</p>
      </Card>
    );
  }

  const Icon = deviceIcons[device.icon];
  const isOffline = device.status === "offline";
  const basicStats: DeviceStat[] = [
    { label: "Power", value: isOn || isOffline ? device.power : "Off" },
    { label: "Health", value: device.health === null ? "—" : String(device.health), unit: device.health === null ? undefined : "%" },
    { label: "Last seen", value: device.lastSeen },
    { label: "Device ID", value: device.id },
  ];

  return (
    <Card className={cardClass}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-full",
              device.status === "alert" ? "bg-critical-soft text-critical-text" : "bg-chip",
            )}
          >
            <Icon className="size-5" strokeWidth={1.75} />
          </span>
          <div className="flex flex-col gap-1">
            <span className="flex items-center gap-2">
              <span className="text-[19px] leading-6">{device.name}</span>
              <DeviceStatusChip status={device.status} size="sm" />
            </span>
            <span className="text-[12px] text-muted">
              {device.type} · {device.location}
            </span>
          </div>
        </div>
        <IconButton label="Close details" outline className="size-9" onClick={onClose}>
          <X className="size-3.5" strokeWidth={1.75} />
        </IconButton>
      </div>

      {detail?.alert && (
        <div className="flex gap-2.5 rounded-2xl bg-critical-soft px-3.5 py-3">
          <TriangleAlert className="mt-px size-4 shrink-0 text-critical-text" strokeWidth={1.75} />
          <div className="flex flex-col gap-0.5">
            <span className="text-[13px] font-medium">{detail.alert.title}</span>
            <span className="text-[11.5px] text-secondary">{detail.alert.message}</span>
          </div>
        </div>
      )}

      {detail ? (
        <>
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] text-muted">Live power</span>
              <span className="flex items-center gap-1.5 text-[11.5px] text-body">
                <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                Live
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex items-baseline gap-0.5">
                <span className="text-[42px] leading-[53px]">{isOn ? detail.livePowerKw : 0}</span>
                <span className="text-[15px] font-light text-faint">kW</span>
              </span>
              {isOn && (
                <span className="rounded-full bg-critical-soft px-2 py-0.75 text-[11px] font-medium text-critical-text">
                  {detail.delta}
                </span>
              )}
            </div>
            <Sparkline values={detail.history} highlightFrom={detail.afterHoursFrom} />
            <div className="flex justify-between text-[10.5px] text-faint">
              {["00", "06", "12", "18", "Now"].map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {detail.stats.map((stat) => (
              <StatTile key={stat.label} stat={stat} />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2">
            {basicStats.map((stat) => (
              <StatTile key={stat.label} stat={stat} />
            ))}
          </div>
          <p className="text-[12px] text-muted">Detailed telemetry isn't available for this device in the demo data.</p>
        </>
      )}

      {!isOffline && (
        <div className="flex flex-col gap-3 pt-1">
          <span className="text-[13.5px] font-medium">Controls</span>
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-body">Power</span>
            <Switch checked={isOn} label={`Power ${device.name}`} onChange={onPowerChange} />
          </div>
          {detail && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-body">Setpoint</span>
                <div className="flex h-8.5 items-center gap-3 rounded-full bg-[#f1f2f5] p-1">
                  <IconButton label="Lower setpoint" className="size-6.5" onClick={() => setSetpoint((value) => Math.max(16, value - 1))}>
                    <Minus className="size-3" strokeWidth={2} />
                  </IconButton>
                  <span className="w-7.5 text-center text-[13px]">{setpoint}°C</span>
                  <IconButton label="Raise setpoint" className="size-6.5" onClick={() => setSetpoint((value) => Math.min(30, value + 1))}>
                    <Plus className="size-3" strokeWidth={2} />
                  </IconButton>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-body">Mode</span>
                <Segmented options={modeOptions} value={mode} onChange={setMode} className="bg-[#f1f2f5] p-0.75" />
              </div>
            </>
          )}
        </div>
      )}

      {detail?.maintenance && (
        <div className="flex items-center gap-3 rounded-2xl bg-warning-soft px-3.5 py-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white">
            <Wrench className="size-3.75" strokeWidth={1.75} />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="text-[13px] font-medium">{detail.maintenance.title}</span>
            <span className="text-[11.5px] text-secondary">{detail.maintenance.detail}</span>
          </div>
        </div>
      )}

      <div className="mt-auto flex gap-2">
        <Button variant="secondary" className="h-10.75 flex-1 border-[#dde0e5] text-[13.5px] font-normal">
          Create ticket
        </Button>
        {!isOffline && (
          <Button className="h-10.75 flex-1 gap-1.75 text-[13.5px] font-normal" onClick={() => onPowerChange(!isOn)}>
            <Power className="size-3.5" strokeWidth={1.75} />
            {isOn ? "Turn off" : "Turn on"}
          </Button>
        )}
      </div>
    </Card>
  );
}