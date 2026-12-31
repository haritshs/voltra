import { ChevronDown } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { FormField } from "../../components/ui/FormField";
import { cn } from "../../lib/cn";
import { buildingTypes, timezones, weekdays } from "../../data/settings";
import type { SettingsErrors, SettingsForm } from "../../types/energy";
import type { FieldChange } from "./validation";

const inputClass = "w-full min-w-0 bg-transparent text-[13.5px] outline-none";
const selectClass = "w-full min-w-0 cursor-pointer appearance-none bg-transparent text-[13.5px] outline-none";

type CardProps = { form: SettingsForm; errors: SettingsErrors; onChange: FieldChange };

export function BuildingProfileCard({ form, errors, onChange }: CardProps) {
  return (
    <Card id="building-profile" className="scroll-mt-6 pt-6.5 pb-6">
      <CardHeader title="Building profile" subtitle="Used for baselines, reports and occupancy schedules" />

      <div className="grid grid-cols-1 gap-x-4.5 md:grid-cols-2 gap-y-4 pt-5">
        <FormField label="Building name" error={errors.name}>
          <input className={inputClass} value={form.name} onChange={(e) => onChange("name", e.target.value)} />
        </FormField>
        <FormField label="Building type" suffix={<ChevronDown className="size-3.5" />}>
          <select className={selectClass} value={form.type} onChange={(e) => onChange("type", e.target.value)}>
            {buildingTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Address">
          <input className={inputClass} value={form.address} onChange={(e) => onChange("address", e.target.value)} />
        </FormField>
        <FormField label="Floors" suffix="floors" error={errors.floors}>
          <input className={inputClass} inputMode="numeric" value={form.floors} onChange={(e) => onChange("floors", e.target.value)} />
        </FormField>
        <FormField label="Gross floor area" suffix="m²" error={errors.area}>
          <input className={inputClass} inputMode="decimal" value={form.area} onChange={(e) => onChange("area", e.target.value)} />
        </FormField>
        <FormField label="Timezone" suffix={<ChevronDown className="size-3.5" />}>
          <select className={selectClass} value={form.timezone} onChange={(e) => onChange("timezone", e.target.value)}>
            {timezones.map((zone) => (
              <option key={zone}>{zone}</option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="flex flex-col gap-2 pt-5">
        <span className="text-[12px] text-secondary">Operating hours</span>
        <div className="flex flex-wrap items-center gap-2">
          {weekdays.map((day) => {
            const isOn = form.days.includes(day);
            return (
              <button
                key={day}
                type="button"
                aria-pressed={isOn}
                onClick={() =>
                  onChange("days", isOn ? form.days.filter((d) => d !== day) : weekdays.filter((d) => d === day || form.days.includes(d)))
                }
                className={cn(
                  "h-10 w-13 rounded-xl text-[12.5px] transition-colors",
                  isOn ? "bg-ink text-white" : "bg-[#f1f2f5] text-muted hover:text-ink",
                )}
              >
                {day}
              </button>
            );
          })}
          <span className={cn("ml-auto flex h-10 items-center gap-2 rounded-xl border bg-white px-3.5", errors.close ? "border-critical-text" : "border-[#e3e5ea]")}>
            <input type="time" aria-label="Opening time" className="bg-transparent text-[13.5px] outline-none" value={form.open} onChange={(e) => onChange("open", e.target.value)} />
            <span className="text-faint">–</span>
            <input type="time" aria-label="Closing time" className="bg-transparent text-[13.5px] outline-none" value={form.close} onChange={(e) => onChange("close", e.target.value)} />
          </span>
        </div>
        {(errors.days || errors.close) && (
          <span className="text-[11.5px] text-critical-text">{errors.days ?? errors.close}</span>
        )}
      </div>
    </Card>
  );
}