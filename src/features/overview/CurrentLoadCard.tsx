import { Card } from "../../components/ui/Card";

type CurrentLoadCardProps = {
  valueKw: number;
  deltaPct: number;
  deltaKw: number;
};

export function CurrentLoadCard({ valueKw, deltaPct, deltaKw }: CurrentLoadCardProps) {
  return (
    <Card className="w-[420px]">
      <h2 className="text-[19px] tracking-tight">Current Load</h2>
      <p className="mt-1 text-[12.5px] text-muted">Main meter · live</p>

      <div className="mt-6 flex items-center gap-3">
        <span className="text-[50px] leading-none tracking-tighter">{valueKw}</span>
        <span className="text-[17px] font-light text-muted">kW</span>
        <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-medium">
          {deltaPct}%
        </span>
      </div>

      <p className="mt-2 text-[13px] text-muted">{deltaKw} kW vs yesterday at this hour</p>
    </Card>
  );
}