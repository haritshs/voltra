import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { DeltaBadge } from "../../components/ui/DeltaBadge";
import { OpenButton } from "../../components/ui/OpenButton";
import { formatSigned } from "../../lib/format";
import { Gauge } from "./Gauge";
import { CountUp } from "../../components/ui/CountUp";

type LoadPart = { label: string; valueKw: number; color: string };

type CurrentLoadCardProps = {
  valueKw: number;
  deltaPct: number;
  deltaKw: number;
  peakLimitKw: number;
  breakdown: LoadPart[];
};

export function CurrentLoadCard({ valueKw, deltaPct, deltaKw, peakLimitKw, breakdown }: CurrentLoadCardProps) {
  const percent = Math.round((valueKw / peakLimitKw) * 100);

  return (
    <Card>
      <CardHeader title="Current Load" subtitle="Main meter · live" action={<OpenButton />} />

      <div className="mt-5.5 flex items-center gap-3">
        <p className="flex items-baseline gap-0.5">
          <CountUp value={valueKw} className="text-[50px] leading-[63px]" />
          <span className="text-[17px] font-light text-faint">kW</span>
        </p>
        <DeltaBadge value={deltaPct} />
      </div>
      <p className="text-[13px] text-muted">{formatSigned(deltaKw)} kW vs yesterday at this hour</p>

      <Gauge
        percent={percent}
        caption={`of ${peakLimitKw.toLocaleString("en-US")} kW peak limit`}
        className="mt-6.75"
      />

      <div className="mt-6.75 flex justify-between">
        {breakdown.map((part, index) => (
          <div
            key={part.label}
            className={index === breakdown.length - 1 ? "flex flex-col items-end gap-2" : "flex flex-col gap-2"}
          >
            <span className="flex items-center gap-2 text-[12.5px]">
              <span className="size-1.75 rounded-full" style={{ backgroundColor: part.color }} />
              {part.label}
            </span>
            <span className="text-[17px]">{part.valueKw} kW</span>
          </div>
        ))}
      </div>
    </Card>
  );
}