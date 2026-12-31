import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type ThreeColumnLayoutProps = {
  left: ReactNode;
  main: ReactNode;
  right: ReactNode;
  className?: string;
};

export function ThreeColumnLayout({ left, main, right, className }: ThreeColumnLayoutProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 pt-5.25 pb-24 lg:grid-cols-2",
        "2xl:grid-cols-[minmax(340px,420px)_minmax(0,1fr)_minmax(320px,399px)]",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-5 lg:col-span-2 2xl:order-2 2xl:col-span-1">{main}</div>
      <div className="flex min-w-0 flex-col gap-5 2xl:order-1">{left}</div>
      <div className="flex min-w-0 flex-col gap-5 2xl:order-3">{right}</div>
    </div>
  );
}