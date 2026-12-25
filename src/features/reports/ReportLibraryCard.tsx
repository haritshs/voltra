import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { FileText, Leaf, Moon, Plus, Receipt, Search, Sun, TrendingUp } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { IconButton } from "../../components/ui/IconButton";
import { cn } from "../../lib/cn";
import type { ReportIcon, ReportTemplate } from "../../types/energy";

const reportIcons: Record<ReportIcon, LucideIcon> = {
  file: FileText,
  leaf: Leaf,
  receipt: Receipt,
  moon: Moon,
  trend: TrendingUp,
  sun: Sun,
};

type ReportLibraryCardProps = {
  reports: ReportTemplate[];
  scheduledCount: number;
  selectedId: string;
  onSelect: (id: string) => void;
};

export function ReportLibraryCard({ reports, scheduledCount, selectedId, onSelect }: ReportLibraryCardProps) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const visible = reports.filter((report) => !query || report.name.toLowerCase().includes(query));

  return (
    <Card className="pt-6.5 pb-6">
      <CardHeader
        title="Report Library"
        subtitle={`${reports.length} templates · ${scheduledCount} scheduled`}
        action={
          <IconButton label="New template" outline className="size-9">
            <Plus className="size-3.5" strokeWidth={1.75} />
          </IconButton>
        }
      />

      <label className="mt-4 mb-3.5 flex h-9.5 items-center gap-2 rounded-full bg-subtle px-3.5">
        <Search className="size-3.5 shrink-0 text-muted" strokeWidth={1.75} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search reports"
          className="w-full bg-transparent text-[12.5px] outline-none placeholder:text-faint"
        />
      </label>

      <ul className="flex flex-col gap-1.5">
        {visible.map((report) => {
          const Icon = reportIcons[report.icon];
          const isActive = report.id === selectedId;
          return (
            <li key={report.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(report.id)}
                className={cn(
                  "flex h-15 w-full items-center gap-3 rounded-2xl pr-3.5 pl-2.5 text-left transition-colors",
                  isActive ? "bg-ink text-white" : "bg-subtle hover:bg-[#eef0f3]",
                )}
              >
                <span className={cn("flex size-9.5 shrink-0 items-center justify-center rounded-full", isActive ? "bg-[#2a2b30]" : "bg-white")}>
                  <Icon className="size-4" strokeWidth={1.75} />
                </span>
                <span className="flex flex-1 flex-col gap-0.75">
                  <span className="text-[13.5px]">{report.name}</span>
                  <span className={cn("text-[11.5px]", isActive ? "text-faint" : "text-muted")}>{report.meta}</span>
                </span>
                <span className={cn("text-[11.5px]", isActive ? "text-faint" : "text-muted")}>{report.last}</span>
              </button>
            </li>
          );
        })}
        {visible.length === 0 && <li className="py-8 text-center text-[12.5px] text-muted">No reports found.</li>}
      </ul>
    </Card>
  );
}