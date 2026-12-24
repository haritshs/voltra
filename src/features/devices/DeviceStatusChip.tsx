import { cn } from "../../lib/cn";
import type { DeviceStatus } from "../../types/energy";
import { statusStyles } from "./deviceVisuals";

type DeviceStatusChipProps = {
  status: DeviceStatus;
  size?: "sm" | "md";
};

export function DeviceStatusChip({ status, size = "md" }: DeviceStatusChipProps) {
  const style = statusStyles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full",
        size === "md" ? "h-5.75 gap-1.5 pr-2.75 pl-2.5 text-[12px]" : "h-4.5 gap-1.25 pr-2.25 pl-2 text-[11.5px]",
        style.chip,
      )}
    >
      {status !== "offline" && <span className="size-1.5 rounded-full bg-current" />}
      {style.label}
    </span>
  );
}