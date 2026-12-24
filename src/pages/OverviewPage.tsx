//import { ChevronDown, RefreshCw, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "../components/layouts/PageHeader";
//import { IconButton } from "../components/ui/IconButton";
import { PageControls } from "../components/layouts/PageControls";

import {
  anomalies,
  currentLoad,
  energyCost,
  energyFlow,
  floorLoads,
  flowTotals,
  insight,
} from "../data/overview";
import { AnomaliesCard } from "../features/overview/AnomaliesCard";
import { BuildingInsightsCard } from "../features/overview/BuildingInsightsCard";
import { CurrentLoadCard } from "../features/overview/CurrentLoadCard";
import { EnergyCostCard } from "../features/overview/EnergyCostCard";
import { EnergyFlowCard } from "../features/overview/EnergyFlowCard";
import { FloorLoadCard } from "../features/overview/FloorLoadCard";
import { QuickControls } from "../features/overview/QuickControls";

/*function HeaderControls() {
  return (
    <>
      <span className="flex h-10 items-center gap-2 rounded-full bg-white/70 px-4 text-[13.5px]">
        <span className="size-2 animate-pulse rounded-full bg-accent" />
        Live · updated 5s ago
      </span>
      <button type="button" className="flex h-10 items-center gap-2 rounded-full bg-white px-4.5 text-[13.5px]">
        Today, 22 Dec
        <ChevronDown className="size-3.25 text-muted" />
      </button>
      <IconButton label="Refresh" className="size-10.25">
        <RefreshCw className="size-4" strokeWidth={1.75} />
      </IconButton>
      <IconButton label="Filters" className="size-10.25">
        <SlidersHorizontal className="size-4" strokeWidth={1.75} />
      </IconButton>
    </>
  );
}*/

export function OverviewPage() {
  return (
    <>
      <PageHeader title="Energy Center" actions={<PageControls />} />

      <div className="grid grid-cols-[420px_minmax(0,1fr)_399px] items-start gap-5 pt-5.25 pb-24">
        <div className="flex flex-col gap-5">
          <CurrentLoadCard {...currentLoad} />
          <EnergyCostCard {...energyCost} />
        </div>

        <div className="flex flex-col gap-5">
          <EnergyFlowCard totals={flowTotals} flow={energyFlow} liveKw={currentLoad.valueKw} />
          <AnomaliesCard anomalies={anomalies}/>
        </div>

        <div className="flex flex-col gap-5">
          <BuildingInsightsCard {...insight} />
          <FloorLoadCard floors={floorLoads} />
        </div>
      </div>
      <QuickControls className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2" />
    </>
  );
}