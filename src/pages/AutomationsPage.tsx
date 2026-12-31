import { useState } from "react";
import { Plus } from "lucide-react";
import { PageControls } from "../components/layouts/PageControls";
import { PageHeader } from "../components/layouts/PageHeader";
import { Button } from "../components/ui/Button";
import { automationStats, automations, flows } from "../data/automations";
import { AutomationListCard } from "../features/automations/AutomationListCard";
import { FlowBuilderCard } from "../features/automations/FlowBuilderCard";
import { ImpactStrip } from "../features/automations/ImpactStrip";
import { QuickControls } from "../features/overview/QuickControls";

export function AutomationsPage() {
  const [selectedId, setSelectedId] = useState("hvac-night");
  const [active, setActive] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(automations.map((item) => [item.id, item.on])),
  );

  const activeCount =
    automationStats.active + automations.reduce((sum, item) => sum + (Number(active[item.id]) - Number(item.on)), 0);

  const selected = automations.find((item) => item.id === selectedId) ?? automations[0];
  const toggle = (id: string, on: boolean) => setActive((prev) => ({ ...prev, [id]: on }));

  return (
    <>
      <PageHeader
        title="Automations"
        actions={
          <PageControls>
            <Button className="h-10 gap-2 px-4.5 text-[13.5px] font-normal">
              <Plus className="size-4" strokeWidth={1.75} />
              New automation
            </Button>
          </PageControls>
        }
      />

      <div className="flex flex-col gap-5 pt-5.25 pb-24">
        <ImpactStrip stats={automationStats} activeCount={activeCount} />

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[400px_minmax(0,1fr)] 2xl:grid-cols-[460px_minmax(0,1fr)]">
          <AutomationListCard
            automations={automations}
            total={automationStats.total}
            activeCount={activeCount}
            active={active}
            onToggle={toggle}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          <FlowBuilderCard
            key={selectedId}
            automation={selected}
            flow={flows[selectedId]}
            isActive={active[selectedId]}
          />
        </div>
      </div>

      <QuickControls className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2" />
    </>
  );
}