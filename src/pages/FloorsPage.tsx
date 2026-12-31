import { Layers } from "lucide-react";
import { PageControls } from "../components/layouts/PageControls";
import { PageHeader } from "../components/layouts/PageHeader";
import { Button } from "../components/ui/Button";
import {
  core,
  floorDevices,
  floorKpis,
  hourlyLoad,
  hvacUnits,
  recommendation,
  selectedFloor,
  stackFloors,
  zoneAlert,
  zones,
} from "../data/floors";
import { BuildingStackCard } from "../features/floors/BuildingStackCard";
import { DevicesCard } from "../features/floors/DevicesCard";
import { FloorPlanCard } from "../features/floors/FloorPlanCard";
import { LoadTodayCard } from "../features/floors/LoadTodayCard";
import { RecommendedActionCard } from "../features/floors/RecommendedActionCard";
import { QuickControls } from "../features/overview/QuickControls";
import { ThreeColumnLayout } from "../components/layouts/ThreeColumnLayout";

export function FloorsPage() {
  return (
    <>
      <PageHeader
        title="Floors"
        actions={
          <PageControls>
            <Button className="h-10 gap-2 px-4.5 text-[13.5px] font-normal">
              <Layers className="size-4" strokeWidth={1.75} />
              Compare floors
            </Button>
          </PageControls>
        }
      />

      <ThreeColumnLayout
        className="items-start"
        left={
          <>
          <BuildingStackCard floors={stackFloors} className="flex-1" />
          </>
        }
        main={
          <>
            <FloorPlanCard
            floor={selectedFloor.floor}
            tenant={selectedFloor.tenant}
            subtitle={selectedFloor.subtitle}
            kpis={floorKpis}
            zones={zones}
            core={core}
            hvacUnits={hvacUnits}
            alert={zoneAlert}
            />
            <LoadTodayCard {...hourlyLoad} />
          </>
        }
        right={
          <>
            <RecommendedActionCard {...recommendation} />
            <DevicesCard floor={selectedFloor.floor} connected={12} devices={floorDevices} className="flex-1" />
          </>
        }
      />

      {/* <div className="grid grid-cols-[420px_minmax(0,1fr)_399px] gap-5 pt-5.25 pb-24">
        <div className="flex flex-col">
          <BuildingStackCard floors={stackFloors} className="flex-1" />
        </div>

        <div className="flex flex-col gap-5">
          <FloorPlanCard
            floor={selectedFloor.floor}
            tenant={selectedFloor.tenant}
            subtitle={selectedFloor.subtitle}
            kpis={floorKpis}
            zones={zones}
            core={core}
            hvacUnits={hvacUnits}
            alert={zoneAlert}
          />
          <LoadTodayCard {...hourlyLoad} />
        </div>

        <div className="flex flex-col gap-5">
          <RecommendedActionCard {...recommendation} />
          <DevicesCard floor={selectedFloor.floor} connected={12} devices={floorDevices} className="flex-1" />
        </div>
      </div> */}

      <QuickControls temperature={23} className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2" />
    </>
  );
}