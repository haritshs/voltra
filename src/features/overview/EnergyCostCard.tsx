import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { DeltaBadge } from "../../components/ui/DeltaBadge";
import { OpenButton } from "../../components/ui/OpenButton";
import { formatJt } from "../../lib/format";
import { CostChart } from "./CostChart";

type EnergyCostCardProps = {
  todayJt: number;
  deltaPct: number;
  yesterdayJt: number;
  ratePerKwh: number;
  days: string[];
  weekJt: number[];
  todayIndex: number;
};

export function EnergyCostCard({ todayJt, deltaPct, yesterdayJt, ratePerKwh, days, weekJt, todayIndex }: EnergyCostCardProps) {
  const [whole, decimal] = formatJt(todayJt).split(",");

  return (
    <Card className="bg-transparent bg-linear-to-b from-white/85 via-[#fffbef]/90 via-55% to-[#fcefc4]/95">
      <CardHeader
        title="Energy Cost"
        subtitle={`Today · blended Rp ${ratePerKwh.toLocaleString("id-ID")}/kWh`}
        action={<OpenButton />}
      />

      <div className="mt-4.5 flex items-center gap-3">
        <p className="flex items-baseline gap-0.5">
          <span className="text-sm">Rp</span>
          <span className="text-[46px] leading-[58px]">{whole}</span>
          <span className="text-[46px] leading-[58px] text-ghost">,{decimal}</span>
          <span className="text-sm font-light text-faint">jt</span>
        </p>
        <DeltaBadge value={deltaPct} />
      </div>
      <p className="text-[13px] text-muted">Rp {formatJt(yesterdayJt)} jt yesterday</p>

      <CostChart days={days} values={weekJt} activeIndex={todayIndex} className="mt-8" />
    </Card>
  );
}