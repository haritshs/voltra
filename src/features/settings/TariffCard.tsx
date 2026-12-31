import { ChevronDown, Info } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { FormField } from "../../components/ui/FormField";
import { cn } from "../../lib/cn";
import { tariffPlans, tariffRates } from "../../data/settings";
import type { SettingsErrors, SettingsForm } from "../../types/energy";
import { toNumber } from "./validation";
import type { FieldChange } from "./validation";

const hours = Array.from({ length: 24 }, (_, hour) => hour);
const axis = [0, 6, 12, 17, 22, 24];

type CardProps = { form: SettingsForm; errors: SettingsErrors; onChange: FieldChange };

export function TariffCard({ form, errors, onChange }: CardProps) {
  const { offPeak, peak, peakStart, peakEnd, blended } = tariffRates;
  const capacity = toNumber(form.capacity);
  const alertKw = Number.isNaN(capacity) ? "—" : `${Math.round((capacity * form.alertPct) / 100).toLocaleString("en-US")} kW`;

  return (
    <Card className="flex-1 pt-6.5 pb-6">
      <CardHeader title="Electricity tariff" subtitle="Time-of-use rates for cost and savings calculations" />

      <div className="grid grid-cols-1 gap-4.5 md:grid-cols-2 pt-5">
        <FormField label="Tariff plan" suffix={<ChevronDown className="size-3.5" />}>
          <select
            className="w-full min-w-0 cursor-pointer appearance-none bg-transparent text-[13.5px] outline-none"
            value={form.tariff}
            onChange={(e) => onChange("tariff", e.target.value)}
          >
            {tariffPlans.map((plan) => (
              <option key={plan}>{plan}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Contract capacity" suffix="kW" error={errors.capacity}>
          <input
            className="w-full min-w-0 bg-transparent text-[13.5px] outline-none"
            inputMode="numeric"
            value={form.capacity}
            onChange={(e) => onChange("capacity", e.target.value)}
          />
        </FormField>
      </div>

      <div className="flex flex-col gap-2.5 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] text-secondary">Daily rate schedule</span>
          <span className="flex gap-4 text-[11.5px] text-body">
            <span className="flex items-center gap-1.5">
              <span className="size-2.25 rounded-[3px] bg-[#c9d6f7]" />
              Off-peak · Rp {offPeak.toLocaleString("id-ID")}/kWh
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.25 rounded-[3px] bg-accent" />
              Peak · Rp {peak.toLocaleString("id-ID")}/kWh
            </span>
          </span>
        </div>
        <div className="flex h-8.5 gap-0.5">
          {hours.map((hour) => (
            <span
              key={hour}
              title={`${String(hour).padStart(2, "0")}:00`}
              className={cn("flex-1 rounded-md", hour >= peakStart && hour < peakEnd ? "bg-accent" : "bg-[#c9d6f7]")}
            />
          ))}
        </div>
        <div className="relative h-3.25 text-[10.5px] text-faint">
          {axis.map((hour, i) => (
            <span
              key={hour}
              className={cn("absolute", i === 0 ? "" : i === axis.length - 1 ? "-translate-x-full" : "-translate-x-1/2")}
              style={{ left: `${(hour / 24) * 100}%` }}
            >
              {String(hour).padStart(2, "0")}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-5">
        <div className="flex items-center justify-between">
          <label htmlFor="alert-threshold" className="text-[12px] text-secondary">
            Alert me when load reaches
          </label>
          <span className="text-[13px]">
            {form.alertPct}% · {alertKw}
          </span>
        </div>
        <input
          id="alert-threshold"
          type="range"
          min={50}
          max={100}
          value={form.alertPct}
          onChange={(e) => onChange("alertPct", Number(e.target.value))}
          className="w-full cursor-pointer accent-orange"
        />
      </div>

      <p className="mt-auto flex items-center gap-2 rounded-[14px] bg-subtle px-3.5 py-2.5 text-[12px] text-body">
        <Info className="size-3.5 shrink-0" strokeWidth={1.75} />
        Blended rate this month: Rp {blended.toLocaleString("id-ID")}/kWh · used in Energy Cost
      </p>
    </Card>
  );
}