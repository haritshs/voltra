import type { LucideIcon } from "lucide-react";
import { Bell, Check, Clock, Gauge, Leaf, Plus, Power, Users } from "lucide-react";
import { cn } from "../../lib/cn";
import type { AutomationFlow, FlowNodeIcon, FlowNodeKind, FlowStep } from "../../types/energy";

const NODE_W = 220;
const NODE_H = 120;
const CANVAS_W = 1328;
const CANVAS_H = 470;

const kindStyles: Record<FlowNodeKind, { label: string; tag: string }> = {
  trigger: { label: "TRIGGER", tag: "bg-highlight text-ink" },
  if: { label: "IF", tag: "bg-info-soft text-info" },
  and: { label: "AND", tag: "bg-info-soft text-info" },
  then: { label: "THEN", tag: "bg-ink text-white" },
  else: { label: "ELSE", tag: "bg-[#f1f2f5] text-body" },
};

const nodeIcons: Record<FlowNodeIcon, LucideIcon> = {
  clock: Clock,
  users: Users,
  gauge: Gauge,
  power: Power,
  bell: Bell,
  leaf: Leaf,
};

function edgeGeometry(from: FlowStep, to: { x: number; y: number }) {
  if (to.y > from.y + NODE_H) {
    const x = from.x + NODE_W / 2;
    const y1 = from.y + NODE_H;
    const y2 = to.y - 4;
    return {
      line: `M ${x} ${y1} L ${x} ${y2 - 6}`,
      arrow: `M ${x - 4} ${y2 - 6} L ${x} ${y2} L ${x + 4} ${y2 - 6}`,
      dashed: true,
      mid: { x, y: (y1 + y2) / 2 },
    };
  }
  const y = from.y + NODE_H / 2;
  const x1 = from.x + NODE_W;
  const x2 = to.x - 4;
  return {
    line: `M ${x1} ${y} L ${x2} ${y}`,
    arrow: `M ${x2 - 6} ${y - 4} L ${x2} ${y} L ${x2 - 6} ${y + 4}`,
    dashed: false,
    mid: { x: (x1 + x2) / 2, y },
  };
}

type FlowCanvasProps = {
  flow: AutomationFlow;
  zoom: number;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
  doneIds: string[];
  runningId: string | null;
};

export function FlowCanvas({ flow, zoom, selectedNodeId, onSelectNode, doneIds, runningId }: FlowCanvasProps) {
  const byId = Object.fromEntries(flow.nodes.map((node) => [node.id, node]));
  const edges = flow.edges.map((edge) => ({ ...edge, geo: edgeGeometry(byId[edge.from], byId[edge.to]) }));
  const addAction = flow.addActionAt;
  const addActionEdge = edgeGeometry(byId[addAction.after], addAction);

  return (
    <div className="relative origin-top-left transition-transform" style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${zoom})` }}>
      <svg className="pointer-events-none absolute inset-0" width={CANVAS_W} height={CANVAS_H} aria-hidden>
        {[...edges.map((edge) => edge.geo), addActionEdge].map((geo, i) => (
          <g key={i} fill="none" stroke="#b9bec7" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <path d={geo.line} strokeDasharray={geo.dashed ? "4 4" : undefined} />
            <path d={geo.arrow} />
          </g>
        ))}
      </svg>

      {edges.map((edge) =>
        edge.label ? (
          <span
            key={`label-${edge.from}-${edge.to}`}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-2 py-0.5 text-[11px]",
              edge.label === "Yes" ? "bg-online-soft text-online" : "bg-[#f1f2f5] text-body",
            )}
            style={{ left: edge.geo.mid.x, top: edge.geo.mid.y }}
          >
            {edge.label}
          </span>
        ) : edge.addStep ? (
          <button
            key={`add-${edge.from}-${edge.to}`}
            type="button"
            aria-label="Add step"
            className="absolute flex size-5.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#d5d9e1] bg-white text-body hover:border-ink hover:text-ink"
            style={{ left: edge.geo.mid.x, top: edge.geo.mid.y }}
          >
            <Plus className="size-2.75" strokeWidth={2} />
          </button>
        ) : null,
      )}

      {flow.nodes.map((node) => {
        const style = kindStyles[node.kind];
        const Icon = nodeIcons[node.icon];
        const isDone = doneIds.includes(node.id);
        const isRunning = node.id === runningId;
        const isSelected = node.id === selectedNodeId;
        return (
          <button
            key={node.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelectNode(node.id)}
            className={cn(
              "absolute flex flex-col rounded-[18px] border bg-white p-4 text-left transition-all",
              isSelected ? "border-[1.5px] border-accent" : "border-line hover:border-[#c9cdd4]",
              isRunning && "border-accent ring-4 ring-accent/30",
              isDone && "border-online",
            )}
            style={{ left: node.x, top: node.y, width: NODE_W, height: NODE_H }}
          >
            <span className="flex items-center justify-between">
              <span className={cn("rounded-md px-2 py-0.75 text-[10.5px] font-medium", style.tag)}>{style.label}</span>
              <span className={cn("flex size-7.5 items-center justify-center rounded-full", isDone ? "bg-online-soft text-online" : "bg-chip")}>
                {isDone ? <Check className="size-3.5" strokeWidth={2} /> : <Icon className="size-3.5" strokeWidth={1.75} />}
              </span>
            </span>
            <span className="mt-3 text-[14.5px]">{node.title}</span>
            <span className="mt-1.5 text-[12px] text-muted">{node.detail}</span>
          </button>
        );
      })}

      <button
        type="button"
        className="absolute flex h-9.5 w-30.25 items-center justify-center gap-1.5 rounded-full border border-dashed border-[#c9cdd4] bg-white/70 text-[12.5px] text-body hover:border-ink hover:text-ink"
        style={{ left: addAction.x, top: addAction.y }}
      >
        <Plus className="size-3.25" strokeWidth={2} />
        Add action
      </button>
    </div>
  );
}