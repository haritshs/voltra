import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Download, Search } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { IconButton } from "../../components/ui/IconButton";
import { Switch } from "../../components/ui/Switch";
import { cn } from "../../lib/cn";
import type { FleetDevice, StatusFilter } from "../../types/energy";
import { DeviceStatusChip } from "./DeviceStatusChip";
import { deviceIcons, healthColor } from "./deviceVisuals";

const columns = "grid grid-cols-[283fr_100fr_150fr_100fr_86fr_80fr_80fr_44fr] items-center";

type AllDevicesCardProps = {
  devices: FleetDevice[];
  total: number;
  floors: number;
  counts: Record<StatusFilter, number>;
  status: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  search: string;
  onSearchChange: (value: string) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
  power: Record<string, boolean>;
  onPowerChange: (id: string, on: boolean) => void;
  className?: string;
};

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "alerts", label: "Alerts" },
  { value: "offline", label: "Offline" },
  { value: "online", label: "Online" },
];

const pages = [1, 2, 3, null, 42];

export function AllDevicesCard(props: AllDevicesCardProps) {
  const { devices, total, floors, counts, status, onStatusChange, search, onSearchChange } = props;
  const { selectedId, onSelect, power, onPowerChange, className } = props;
  const [page, setPage] = useState(1);

  return (
    <Card className={cn("pt-6.5 pb-5.5", className)}>
      <CardHeader
        title="All Devices"
        subtitle={`${total} devices · ${floors} floors · synced 5s ago`}
        action={
          <div className="flex gap-2">
            <IconButton label="Export list" outline className="size-10">
              <Download className="size-3.75" strokeWidth={1.75} />
            </IconButton>
            <IconButton label="Open full list" outline className="size-10">
              <ArrowUpRight className="size-3.75" strokeWidth={1.75} />
            </IconButton>
          </div>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-5 pb-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="flex h-10 w-full sm:w-67.5 items-center gap-2 rounded-full bg-subtle px-3.5">
            <Search className="size-3.75 shrink-0 text-muted" strokeWidth={1.75} />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search device, ID or location"
              className="w-full bg-transparent text-[13px] outline-none placeholder:text-faint"
            />
          </label>

          <div role="tablist" className="flex gap-1 rounded-full bg-[#f1f2f5] p-1">
            {statusOptions.map((option) => {
              const isActive = option.value === status;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onStatusChange(option.value)}
                  className={cn(
                    "flex h-7 items-center gap-1.5 rounded-full px-3 text-[12.5px] transition-colors",
                    isActive ? "bg-ink text-white" : "hover:bg-white/60",
                  )}
                >
                  {option.value === "alerts" && <span className="size-1.5 rounded-full bg-critical-text" />}
                  {option.label}
                  <span className={cn("text-[11.5px]", isActive ? "text-faint" : "text-muted")}>
                    {counts[option.value]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          {["All floors", "All types"].map((label) => (
            <button
              key={label}
              type="button"
              className="flex h-9.5 items-center gap-2 rounded-full border border-line bg-white pr-3 pl-3.5 text-[12.5px]"
            >
              {label}
              <ChevronDown className="size-3 text-muted" />
            </button>
          ))}
        </div>
      </div>

      <div className="-mx-1 overflow-x-auto px-1">
        <div className="min-w-[880px]">
        
          <div className={cn(columns, "border-b border-line px-3 pb-2.5 text-[11.5px] text-muted")}>
            <span>Device</span>
            <span>Type</span>
            <span>Location</span>
            <span>Status</span>
            <span>Power</span>
            <span>Health</span>
            <span>Last seen</span>
            <span />
          </div>

          <div className="flex flex-col gap-0.5 pt-1.5">
            {devices.length === 0 && (
              <p className="py-16 text-center text-[13px] text-muted">No devices match these filters.</p>
            )}

            {devices.map((device) => {
              const Icon = deviceIcons[device.icon];
              const isSelected = device.id === selectedId;
              const isOn = power[device.id];
              const isOffline = device.status === "offline";
              return (
                <div
                  key={device.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(device.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(device.id);
                    }
                  }}
                  className={cn(
                    columns,
                    "h-13.5 cursor-pointer rounded-[14px] border px-3 text-[13px] transition-colors",
                    isSelected ? "border-highlight bg-[#fdf1e6]" : "border-transparent hover:bg-subtle",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex size-8.5 shrink-0 items-center justify-center rounded-full",
                        device.status === "alert" ? "bg-critical-soft text-critical-text" : "bg-chip",
                      )}
                    >
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <span className="flex flex-col gap-px">
                      <span className="text-[13.5px]">{device.name}</span>
                      <span className="text-[11px] text-muted">{device.id}</span>
                    </span>
                  </span>
                  <span className="text-body">{device.type}</span>
                  <span className="text-body">{device.location}</span>
                  <span>
                    <DeviceStatusChip status={device.status} />
                  </span>
                  <span className={cn(!isOn && !isOffline && "text-muted")}>
                    {isOn || isOffline ? device.power : "Off"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className={cn("size-1.75 rounded-full", healthColor(device.health))} />
                    {device.health === null ? "—" : `${device.health}%`}
                  </span>
                  <span className="text-muted">{device.lastSeen}</span>
                  <span className="flex justify-end" onClick={(event) => event.stopPropagation()}>
                    {!isOffline && (
                      <Switch
                        checked={isOn}
                        label={`Toggle ${device.name}`}
                        onChange={(checked) => onPowerChange(device.id, checked)}
                      />
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
        <span className="text-[12.5px] text-muted">
          Showing 1–{devices.length} of {total} devices
        </span>
        <div className="flex items-center gap-1.5">
          <IconButton label="Previous page" outline className="size-8.5" onClick={() => setPage(Math.max(1, page - 1))}>
            <ChevronLeft className="size-3.25" strokeWidth={1.75} />
          </IconButton>
          {pages.map((number, index) =>
            number === null ? (
              <span key={`gap-${index}`} className="px-1 text-[12.5px] text-muted">
                …
              </span>
            ) : (
              <button
                key={number}
                type="button"
                aria-current={number === page ? "page" : undefined}
                onClick={() => setPage(number)}
                className={cn(
                  "flex size-8.5 items-center justify-center rounded-full text-[12.5px]",
                  number === page ? "bg-ink text-white" : "border border-line bg-white hover:bg-subtle",
                )}
              >
                {number}
              </button>
            ),
          )}
          <IconButton label="Next page" outline className="size-8.5" onClick={() => setPage(Math.min(42, page + 1))}>
            <ChevronRight className="size-3.25" strokeWidth={1.75} />
          </IconButton>
        </div>
      </div>
    </Card>
  );
}