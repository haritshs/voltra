import { Sparkles } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";

type HighlightsCardProps = {
  month: string;
  headline: string;
  points: string[];
};

export function HighlightsCard({ month, headline, points }: HighlightsCardProps) {
  return (
    <Card className="border-white/70 bg-transparent bg-linear-130 from-[#fad36a] via-[#f8e7bc] to-[#c6d5f8] pt-6.5 pb-6">
      <CardHeader
        title={`${month} Highlights`}
        subtitle="Written by Voltra AI · editable"
        subtitleClassName="text-[#6e6650]"
        action={
          <span className="flex size-9 items-center justify-center rounded-full bg-white/80">
            <Sparkles className="size-3.75" strokeWidth={1.75} />
          </span>
        }
      />
      <p className="pt-3.5 pb-3 text-[22px] leading-7">{headline}</p>
      <ul className="flex flex-col gap-2">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-2 text-[12.5px] text-[#3a3d44]">
            <span className="size-1.5 shrink-0 rounded-full bg-ink" />
            {point}
          </li>
        ))}
      </ul>
    </Card>
  );
}