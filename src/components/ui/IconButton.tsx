import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
};

export function IconButton({ label, className, type = "button", children, ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-subtle",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}