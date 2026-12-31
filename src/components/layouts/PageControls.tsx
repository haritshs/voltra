import type { ReactNode } from "react";
import { ChevronDown, RefreshCw, SlidersHorizontal } from "lucide-react";
import { IconButton } from "../ui/IconButton";

export function PageControls({ children, dateLabel = "Today, 22 Dec" }: { children?: ReactNode; dateLabel?: string }) {
  return (
    <>
      <span className="hidden h-10 items-center gap-2 rounded-full bg-white/70 px-4 text-[13.5px] md:flex">
        <span className="size-2 animate-pulse rounded-full bg-accent" />
        Live · updated 5s ago
      </span>
      <button type="button" className="flex h-10 items-center gap-2 rounded-full bg-white px-4.5 text-[13.5px]">
        {dateLabel}
        <ChevronDown className="size-3.25 text-muted" />
      </button>
      {children}
      <IconButton label="Refresh" className="size-10.25">
        <RefreshCw className="size-4" strokeWidth={1.75} />
      </IconButton>
      <IconButton label="Filters" className="size-10.25">
        <SlidersHorizontal className="size-4" strokeWidth={1.75} />
      </IconButton>
    </>
  );
}