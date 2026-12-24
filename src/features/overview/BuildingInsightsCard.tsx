import { ArrowUpRight } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { IconButton } from "../../components/ui/IconButton";

type BuildingInsightsCardProps = {
  updated: string;
  tag: string;
  message: string;
  saving: string;
};

export function BuildingInsightsCard({ updated, tag, message, saving }: BuildingInsightsCardProps) {
  return (
    <Card className="bg-transparent bg-linear-130 from-[#fad36a] via-[#f8e7bc] to-[#c6d5f8]">
      <CardHeader title="Building Insights" subtitle={updated} subtitleClassName="text-[#6e6650]" />

      <div className="mt-20 flex items-center gap-2.5">
        <span className="text-[12.5px] text-[#5c553f]">Action required</span>
        <span className="rounded-full bg-white/85 px-2.25 py-0.75 text-[11.5px] font-medium">{tag}</span>
      </div>

      <p className="py-3 text-[29px] leading-[35px]">{message}</p>

      <div className="flex items-center justify-between">
        <p className="text-[13.5px]">{saving}</p>
        <IconButton label="Apply Eco mode" className="bg-transparent hover:bg-white/40">
          <ArrowUpRight className="size-4" strokeWidth={1.75} />
        </IconButton>
      </div>
    </Card>
  );
}