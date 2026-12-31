import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type CardHeaderProps = {
  title: ReactNode;
  subtitle?: string;
  action?: ReactNode;
  subtitleClassName?: string;
};

export function CardHeader({ title, subtitle, action, subtitleClassName }: CardHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
      <div className="flex flex-col gap-1.25">
        <h2 className="text-[19px] leading-6">{title}</h2>
        {subtitle && <p className={cn("text-[12.5px] text-muted", subtitleClassName)}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}