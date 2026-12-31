import { useEffect, useState } from "react";
import { Check, Maximize2, Minus, Play, Plus, Workflow } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { cn } from "../../lib/cn";
import type { Automation, AutomationFlow } from "../../types/energy";
import { automationIcons } from "./automationVisuals";
import { FlowCanvas } from "./FlowCanvas";

type FlowBuilderCardProps = {
  automation: Automation;
  flow?: AutomationFlow;
  isActive: boolean;
  className?: string;
};

const ZOOM_STEPS = [0.75, 0.9, 1, 1.1, 1.25];

export function FlowBuilderCard({ automation, flow, isActive, className }: FlowBuilderCardProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("occupancy");
  const [zoomIndex, setZoomIndex] = useState(2);
  const [runIndex, setRunIndex] = useState<number | null>(null);
  const [passed, setPassed] = useState(false);
  const [saved, setSaved] = useState(false);

  const runOrder = flow ? flow.nodes.filter((node) => node.kind !== "else").map((node) => node.id) : [];

  useEffect(() => {
    if (runIndex === null) return;
    const timer = setTimeout(() => {
      if (runIndex + 1 >= runOrder.length) {
        setRunIndex(null);
        setPassed(true);
      } else {
        setRunIndex(runIndex + 1);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [runIndex, runOrder.length]);

  const startTest = () => {
    setPassed(false);
    setRunIndex(0);
  };

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Icon = automationIcons[automation.icon];
  const isRunning = runIndex !== null;
  const doneIds = passed ? runOrder : isRunning ? runOrder.slice(0, runIndex) : [];
  const runningId = isRunning ? runOrder[runIndex] : null;
  const zoom = ZOOM_STEPS[zoomIndex];

  return (
    <Card className={cn("gap-4 pt-6.25 pb-6", className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="flex items-center gap-3.5">
          <span className="flex size-11.5 shrink-0 items-center justify-center rounded-full bg-warning-soft">
            <Icon className="size-5" strokeWidth={1.75} />
          </span>
          <div className="flex flex-col gap-1">
            <span className="flex items-center gap-2.5">
              <span className="text-[22px] leading-7">{automation.name}</span>
              <span
                className={cn(
                  "flex h-5 items-center gap-1.5 rounded-full pr-2.5 pl-2 text-[11.5px]",
                  isActive ? "bg-online-soft text-online" : "bg-[#f1f2f5] text-body",
                )}
              >
                <span className="size-1.5 rounded-full bg-current" />
                {isActive ? "Active" : "Paused"}
              </span>
            </span>
            <span className="text-[12.5px] text-muted">{flow ? flow.subtitle : automation.trigger}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="h-10 gap-2 border-[#dde0e5] px-4.25 text-[13px] font-normal" disabled={!flow || isRunning} onClick={startTest}>
            <Play className="size-3" strokeWidth={2} />
            {isRunning ? "Running…" : "Test run"}
          </Button>
          <Button className="h-9.5 gap-1.5 px-4.5 text-[13px] font-normal" onClick={save}>
            {saved && <Check className="size-3.5" strokeWidth={2} />}
            {saved ? "Saved" : "Save changes"}
          </Button>
        </div>
      </div>

      <div className="relative h-[470px] overflow-hidden rounded-[22px] bg-[#f4f5f7] bg-[radial-gradient(#d9dce2_1px,transparent_1px)] [background-size:22px_22px]">
        {flow ? (
          <>
            <div className="absolute inset-0 overflow-auto">
              <FlowCanvas
                flow={flow}
                zoom={zoom}
                selectedNodeId={selectedNodeId}
                onSelectNode={setSelectedNodeId}
                doneIds={doneIds}
                runningId={runningId}
              />
            </div>

            <div className="absolute bottom-3.5 left-4.5 flex h-9 items-center gap-0.5 rounded-full bg-white p-1 shadow-sm">
              <button type="button" aria-label="Zoom out" disabled={zoomIndex === 0} onClick={() => setZoomIndex(zoomIndex - 1)} className="flex size-7 items-center justify-center rounded-full hover:bg-subtle disabled:opacity-40">
                <Minus className="size-3.25" strokeWidth={1.75} />
              </button>
              <span className="w-10.75 text-center text-[12px]">{Math.round(zoom * 100)}%</span>
              <button type="button" aria-label="Zoom in" disabled={zoomIndex === ZOOM_STEPS.length - 1} onClick={() => setZoomIndex(zoomIndex + 1)} className="flex size-7 items-center justify-center rounded-full hover:bg-subtle disabled:opacity-40">
                <Plus className="size-3.25" strokeWidth={1.75} />
              </button>
              <button type="button" aria-label="Reset zoom" onClick={() => setZoomIndex(2)} className="flex size-7 items-center justify-center rounded-full hover:bg-subtle">
                <Maximize2 className="size-3.25" strokeWidth={1.75} />
              </button>
            </div>

            {passed && (
              <span className="absolute top-3.5 right-4.5 flex h-8 items-center gap-1.5 rounded-full bg-online-soft px-3.5 text-[12.5px] text-online">
                <Check className="size-3.5" strokeWidth={2} />
                Test passed · {runOrder.length} steps OK
              </span>
            )}

            <span className="absolute right-4.5 bottom-3.5 flex h-8.5 items-center gap-3 rounded-full bg-ink px-3.5">
              <span className="text-[12px] text-faint">Estimated impact</span>
              <span className="text-[12.5px] text-white">{flow.estimate}</span>
            </span>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
            <Workflow className="size-6 text-muted" strokeWidth={1.5} />
            <p className="text-[13px] text-muted">This automation's flow isn't available in the demo yet.</p>
          </div>
        )}
      </div>

      {flow && (
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-sm">Recent runs</span>
            <button type="button" className="text-[12.5px] text-info hover:underline">
              View history
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 2xl:grid-cols-6">
            {flow.runs.map((run) => (
              <div key={run.day} className={cn("flex h-12 items-center gap-2.5 rounded-2xl px-2.5", run.running ? "bg-warning-soft" : "bg-subtle")}>
                <span
                  className={cn(
                    "flex size-6.5 shrink-0 items-center justify-center rounded-full",
                    run.running ? "bg-accent" : "bg-online-soft text-online",
                  )}
                >
                  {run.running ? <Play className="size-2.75" strokeWidth={2} /> : <Check className="size-2.75" strokeWidth={2.5} />}
                </span>
                <span className="flex flex-col gap-px">
                  <span className="text-[12px]">{run.day}</span>
                  <span className="text-[11px] text-muted">{run.result}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}