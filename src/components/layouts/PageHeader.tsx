import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Building2, ChevronDown } from "lucide-react";
import { IconButton } from "../ui/IconButton";
import { motion } from "motion/react";
import { cardVariants } from "../../lib/motion";

type PageHeaderProps = {
  title: string;
  actions?: ReactNode;
};

export function PageHeader({ title, actions }: PageHeaderProps) {
  const navigate = useNavigate();

  return (
    <motion.div variants={cardVariants} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 pt-6">
      <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3">
        <IconButton label="Back" className="size-13.75" onClick={() => navigate(-1)}>
          <ArrowLeft className="size-5" strokeWidth={1.75} />
        </IconButton>
        <h1 className="text-[44px] leading-[55px]">{title}</h1>
        <button type="button" className="flex h-8.5 items-center gap-2 rounded-full bg-white/70 px-3.5 text-[13.5px]">
          <Building2 className="size-3.75" strokeWidth={1.75} />
          Menara Aksa, Jakarta · 24 floors
          <ChevronDown className="size-3.25 text-muted" />
        </button>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </motion.div>
  );
}