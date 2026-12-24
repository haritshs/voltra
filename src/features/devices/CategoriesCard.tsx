import { ChevronRight } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { cn } from "../../lib/cn";
import type { CategoryId, DeviceCategory } from "../../types/energy";
import { deviceIcons } from "./deviceVisuals";

type CategoriesCardProps = {
  categories: DeviceCategory[];
  selected: CategoryId;
  onSelect: (id: CategoryId) => void;
  className?: string;
};

export function CategoriesCard({ categories, selected, onSelect, className }: CategoriesCardProps) {
  const total = categories.find((category) => category.id === "all")?.count ?? 1;

  return (
    <Card className={cn("pt-6.5 pb-6", className)}>
      <CardHeader title="Categories" subtitle="Filter devices by system" />

      <ul className="flex flex-col gap-1.5 pt-4">
        {categories.map((category) => {
          const Icon = deviceIcons[category.icon];
          const isActive = category.id === selected;
          return (
            <li key={category.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(category.id)}
                className={cn(
                  "flex h-13 w-full items-center gap-3 rounded-2xl pr-3 pl-2.5 text-left transition-colors",
                  isActive ? "bg-ink text-white" : "bg-subtle hover:bg-[#eef0f3]",
                )}
              >
                <span
                  className={cn(
                    "flex size-8.5 shrink-0 items-center justify-center rounded-full",
                    isActive ? "bg-[#2a2b30]" : "bg-white",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                </span>
                <span className="flex flex-1 flex-col gap-1.5">
                  <span className="text-[13.5px]">{category.label}</span>
                  <span className={cn("h-1 w-50 overflow-hidden rounded-full", isActive ? "bg-white/20" : "bg-line")}>
                    <span
                      className="block h-full rounded-full"
                      style={{ width: `${(category.count / total) * 100}%`, backgroundColor: category.barColor }}
                    />
                  </span>
                </span>
                <span className="text-[13.5px]">{category.count}</span>
                <ChevronRight className={cn("size-3.5", isActive ? "text-white/60" : "text-muted")} strokeWidth={1.75} />
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}