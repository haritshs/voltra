import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";

type RecommendedActionCardProps = {
  subtitle: string;
  message: string;
  impacts: { value: string; label: string }[];
};

export function RecommendedActionCard({ subtitle, message, impacts }: RecommendedActionCardProps) {
  const [applied, setApplied] = useState(false);

  return (
    <Card className="border-white/70 bg-transparent bg-linear-130 from-[#fad36a] via-[#f8e7bc] to-[#c6d5f8] pt-6.5 pb-6">
      <CardHeader
        title="Recommended Action"
        subtitle={subtitle}
        subtitleClassName="text-[#6e6650]"
        action={
          <span className="flex size-9 items-center justify-center rounded-full bg-white/80">
            <Sparkles className="size-3.75" strokeWidth={1.75} />
          </span>
        }
      />

      <p className="pt-5.5 pb-4 text-[26px] leading-8">{message}</p>

      <div className="flex gap-2 pb-4.5">
        {impacts.map((impact) => (
          <div key={impact.label} className="flex flex-col gap-px rounded-[14px] bg-white/75 px-3 py-2">
            <span className="text-[15px]">{impact.value}</span>
            <span className="text-[11px] text-secondary">{impact.label}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <Button className="h-10 flex-1 text-[13.5px] font-normal" onClick={() => setApplied(true)}>
          {applied ? "Schedule applied" : "Apply schedule"}
        </Button>
        <Button variant="ghost" className="h-10 border border-ink/15 bg-white/60 px-4.5 text-[13.5px] font-normal hover:bg-white/80">
          Later
        </Button>
      </div>
    </Card>
  );
}