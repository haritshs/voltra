import { formatSigned } from "../../lib/format";

export function DeltaBadge({ value }: { value: number }) {
  return (
    <span className="rounded-full bg-highlight px-2.25 py-0.75 text-[11px] font-medium">
      {formatSigned(value)}%
    </span>
  );
}