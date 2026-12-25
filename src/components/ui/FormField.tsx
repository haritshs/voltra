import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type FormFieldProps = {
  label: string;
  error?: string;
  suffix?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function FormField({ label, error, suffix, children, className }: FormFieldProps) {
  return (
    <label className={cn("flex flex-col gap-2", className)}>
      <span className="text-[12px] text-secondary">{label}</span>
      <span
        className={cn(
          "flex h-11 items-center gap-2 rounded-[14px] border bg-white px-3.5 transition-colors focus-within:border-ink",
          error ? "border-critical-text" : "border-[#e3e5ea]",
        )}
      >
        {children}
        {suffix && <span className="shrink-0 text-[12px] text-faint">{suffix}</span>}
      </span>
      {error && <span className="text-[11.5px] text-critical-text">{error}</span>}
    </label>
  );
}