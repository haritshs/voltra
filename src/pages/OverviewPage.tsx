import { useState } from "react";
import { PageHeader } from "../components/layouts/PageHeader";
import { Segmented } from "../components/ui/Segmented";
import { CurrentLoadCard } from "../features/overview/CurrentLoadCard";

type Range = "day" | "week" | "month";

const rangeOptions: { value: Range; label: string }[] = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

export function OverviewPage() {
  const [range, setRange] = useState<Range>("day");

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        title="Energy Center"
        actions={<Segmented options={rangeOptions} value={range} onChange={setRange} />}
      />
      <CurrentLoadCard valueKw={842} deltaPct={-6} deltaKw={-54} />
    </div>
  );
}