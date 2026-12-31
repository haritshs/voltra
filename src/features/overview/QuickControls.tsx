import { useState } from "react";
import { Lamp, Leaf, Power, Sparkles, Thermometer } from "lucide-react";
import { IconButton } from "../../components/ui/IconButton";
import { cn } from "../../lib/cn";

const pill = "flex h-11 shrink-0 items-center gap-2 rounded-full bg-chip pr-4.5 pl-4 text-sm transition-colors";

export function QuickControls({ temperature = 24, className }: { temperature?: number; className?: string }) {
  const [eco, setEco] = useState(true);

  return (
    <div
      className={cn(
        "flex max-w-[calc(100vw-2rem)] items-center gap-1.5 overflow-x-auto rounded-full [scrollbar-width:none] bg-white/60 p-1.5 shadow-[0_10px_30px_rgba(26,31,51,0.12)] backdrop-blur-md",
        className,
      )}
    >
      <button type="button" className={pill}>
        <Thermometer className="size-4" strokeWidth={1.75} />
        {temperature}°C
      </button>
      <button type="button" className={pill}>
        <Lamp className="size-4" strokeWidth={1.75} />
        Auto
      </button>
      <button
        type="button"
        aria-pressed={eco}
        onClick={() => setEco(!eco)}
        className={cn(pill, eco && "bg-ink text-white")}
      >
        <Leaf className="size-4" strokeWidth={1.75} />
        {eco ? "Eco on" : "Eco off"}
      </button>
      <IconButton label="Power" className="size-11 bg-chip">
        <Power className="size-4.25" strokeWidth={1.75} />
      </IconButton>
      <IconButton label="AI suggestions" className="size-11 bg-chip">
        <Sparkles className="size-4.25" strokeWidth={1.75} />
      </IconButton>
    </div>
  );
}