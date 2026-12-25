import type { EnergyFlowData, FlowNode } from "../../types/energy";
import { motion } from "motion/react";

const W = 949;
const H = 220;
const BAR = 14;
const TOTAL_GAP = 22;

type Placed = FlowNode & { x: number; y: number; h: number; start: number };

function layoutColumn(nodes: FlowNode[], x: number, scale: number): Placed[] {
  const gap = nodes.length > 1 ? TOTAL_GAP / (nodes.length - 1) : 0;
  let y = 0;
  let start = 0;
  return nodes.map((node) => {
    const h = node.valueKw * scale;
    const placed = { ...node, x, y, h, start };
    y += h + gap;
    start += node.valueKw;
    return placed;
  });
}

function ribbons(left: Placed[], right: Placed[], scale: number, colorFrom: "source" | "target") {
  const x0 = left[0].x + BAR;
  const x1 = right[0].x;
  const mx = (x0 + x1) / 2;
  const result: { key: string; d: string; color: string }[] = [];

  for (const a of left) {
    for (const b of right) {
      const s = Math.max(a.start, b.start);
      const e = Math.min(a.start + a.valueKw, b.start + b.valueKw);
      if (e <= s) continue;
      const ly0 = a.y + (s - a.start) * scale;
      const ly1 = a.y + (e - a.start) * scale;
      const ry0 = b.y + (s - b.start) * scale;
      const ry1 = b.y + (e - b.start) * scale;
      result.push({
        key: `${a.id}-${b.id}`,
        d: `M ${x0} ${ly0} C ${mx} ${ly0} ${mx} ${ry0} ${x1} ${ry0} L ${x1} ${ry1} C ${mx} ${ry1} ${mx} ${ly1} ${x0} ${ly1} Z`,
        color: colorFrom === "source" ? a.linkColor : b.linkColor,
      });
    }
  }
  return result;
}

function NodeLabel({ node, align }: { node: Placed; align: "left" | "right" }) {
  const x = align === "right" ? node.x + BAR + 8 : node.x - 8;
  const anchor = align === "right" ? "start" : "end";
  const valueClass = node.danger ? "fill-critical-text" : "fill-ink";
  const labelClass = node.danger ? "fill-critical-text" : "fill-muted";

  if (node.h < 30) {
    return (
      <text x={x} y={node.y + node.h / 2 + 4} textAnchor={anchor} className="text-[11.5px]">
        <tspan className={`font-medium ${valueClass}`}>{node.valueKw} kW</tspan>
        <tspan dx={6} className={`text-[10.5px] ${labelClass}`}>{node.label}</tspan>
      </text>
    );
  }
  return (
    <text x={x} y={node.y + 12} textAnchor={anchor}>
      <tspan className={`text-[12px] font-medium ${valueClass}`}>{node.valueKw} kW</tspan>
      <tspan x={x} dy={15} className={`text-[10.5px] ${labelClass}`}>{node.label}</tspan>
    </text>
  );
}

export function EnergyFlowChart({ data }: { data: EnergyFlowData }) {
  const total = data.columns[0].reduce((sum, node) => sum + node.valueKw, 0);
  const scale = (H - TOTAL_GAP) / total;
  const step = (W - BAR) / (data.columns.length - 1);
  const columns = data.columns.map((nodes, i) => layoutColumn(nodes, i * step, scale));
  const lastIndex = columns.length - 1;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="img" aria-label="Energy flow from sources to systems to outcomes">
      {columns.slice(0, -1).map((column, i) =>
        ribbons(column, columns[i + 1], scale, data.linkColorFrom[i]).map((ribbon) => (
          <motion.path
            key={ribbon.key}
            d={ribbon.d}
            fill={ribbon.color}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
          />
        )),
      )}
      {columns.flat().map((node) => (
        <rect key={node.id} x={node.x} y={node.y} width={BAR} height={node.h} rx={3} fill={node.barColor} />
      ))}
      {columns.map((column, i) =>
        column.map((node) => <NodeLabel key={`label-${node.id}`} node={node} align={i === lastIndex ? "left" : "right"} />),
      )}
    </svg>
  );
}