import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  outline?: boolean;
};

export function IconButton({ label, outline = false, className, type = "button", children, ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-subtle",
        outline && "border border-line",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}