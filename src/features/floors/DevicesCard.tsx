import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Fan, Lightbulb, Plug, Server, Wind } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { OpenButton } from "../../components/ui/OpenButton";
import { Switch } from "../../components/ui/Switch";
import { cn } from "../../lib/cn";
import type { Device, DeviceIcon } from "../../types/energy";

const deviceIcons: Record<DeviceIcon, LucideIcon> = {
  fan: Fan,
  server: Server,
  wind: Wind,
  bulb: Lightbulb,
  plug: Plug,
};

type DevicesCardProps = {
  floor: number;
  connected: number;
  devices: Device[];
  className?: string;
};

export function DevicesCard({ floor, connected, devices, className }: DevicesCardProps) {
  const [power, setPower] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(devices.map((device) => [device.id, device.on])),
  );
  const alerts = devices.filter((device) => device.alert).length;

  return (
    <Card className={cn("pt-6.5 pb-5", className)}>
      <CardHeader
        title={`Devices on Floor ${floor}`}
        subtitle={`${connected} connected · ${alerts} alerts`}
        action={<OpenButton />}
      />

      <ul className="flex flex-col pt-2">
        {devices.map((device) => {
          const Icon = deviceIcons[device.icon];
          const isOn = power[device.id];
          return (
            <li key={device.id} className="flex items-center gap-3 border-b border-[#eef0f3] py-2 last:border-b-0">
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full",
                  device.alert ? "bg-critical-soft text-critical-text" : "bg-chip",
                )}
              >
                <Icon className="size-4" strokeWidth={1.75} />
              </span>
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-[13.5px]">{device.name}</span>
                <span className="text-[11px] text-muted">{device.detail}</span>
              </div>
              <span className={cn("text-[13px]", !isOn ? "text-muted" : device.alert && "text-critical-text")}>
                {isOn ? `${device.powerKw} kW` : "Off"}
              </span>
              <Switch
                checked={isOn}
                label={`Toggle ${device.name}`}
                onChange={(checked) => setPower((prev) => ({ ...prev, [device.id]: checked }))}
              />
            </li>
          );
        })}
      </ul>
    </Card>
  );
}