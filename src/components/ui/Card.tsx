import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <section
      className={`rounded-card border border-white bg-white/80 p-7 shadow-[0_8px_30px_rgba(26,31,51,0.04)] ${className}`}
    >
      {children}
    </section>
  );
}