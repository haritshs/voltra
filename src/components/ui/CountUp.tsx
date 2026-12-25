import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { easeOut } from "../../lib/motion";

type CountUpProps = {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
};

export function CountUp({ value, decimals = 0, duration = 1.2, className }: CountUpProps) {
  const count = useMotionValue(0);
  const text = useTransform(count, (latest) =>
    latest.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
  );

  useEffect(() => {
    const controls = animate(count, value, { duration, ease: easeOut });
    return () => controls.stop();
  }, [count, value, duration]);

  return <motion.span className={className}>{text}</motion.span>;
}