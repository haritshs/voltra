import { MotionConfig, motion } from "motion/react";
import { Outlet, useLocation } from "react-router";
import { easeOut, pageVariants } from "../../lib/motion";
import { TopNav } from "./TopNav";

export function AppShell() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-hidden px-4 pt-4 pb-7 md:px-7 md:pt-5.5">
        <div aria-hidden className="pointer-events-none absolute -bottom-30 -left-62.5 h-125 w-175 rounded-full bg-[#fce7a6]/55 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute -right-70 -bottom-17.5 h-125 w-175 rounded-full bg-[#d6e2fb]/60 blur-[120px]" />
        <div className="relative mx-auto flex max-w-[1864px] flex-col">
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: easeOut }}>
            <TopNav />
          </motion.div>
          <motion.main key={location.pathname} initial="hidden" animate="show" variants={pageVariants}>
            <Outlet />
          </motion.main>
        </div>
      </div>
    </MotionConfig>
  );
}