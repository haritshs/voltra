import { ArrowUpRight } from "lucide-react";
import { IconButton } from "./IconButton";

export function OpenButton({ label = "Open details" }: { label?: string }) {
  return (
    <IconButton label={label} outline>
      <ArrowUpRight className="size-4" strokeWidth={1.75} />
    </IconButton>
  );
}