import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { motion } from "motion/react";
import { cardVariants } from "../../lib/motion";

type CardProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function Card({ children, className, id }: CardProps) {
  return (
    <motion.section
      variants={cardVariants}
      id={id}
      className={cn(
        "flex flex-col rounded-card border border-white bg-white/82 px-7 pt-7 pb-6.5 shadow-[0_8px_30px_rgba(26,31,51,0.04)]",
        className,
      )}
    >
      {children}
    </motion.section>
  );
}