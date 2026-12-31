import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { PageHeader } from "../components/layouts/PageHeader";
import { Button } from "../components/ui/Button";
import { initialSettings } from "../data/settings";
import { BuildingProfileCard } from "../features/settings/BuildingProfileCard";
import { IntegrationsCard } from "../features/settings/IntegrationsCard";
import { SettingsNav } from "../features/settings/SettingsNav";
import { TariffCard } from "../features/settings/TariffCard";
import { TeamCard } from "../features/settings/TeamCard";
import { countChanges, validate } from "../features/settings/validation";
import type { FieldChange } from "../features/settings/validation";
import { cn } from "../lib/cn";
import type { SettingsForm } from "../types/energy";

export function SettingsPage() {
  const [form, setForm] = useState<SettingsForm>(initialSettings);
  const [saved, setSaved] = useState<SettingsForm>(initialSettings);
  const [justSaved, setJustSaved] = useState(false);

  const errors = validate(form);
  const errorCount = Object.keys(errors).length;
  const changes = countChanges(form, saved);

  const update: FieldChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const save = () => {
    setSaved(form);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  useEffect(() => {
    if (changes === 0) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [changes]);

  const status =
    errorCount > 0
      ? `Fix ${errorCount} ${errorCount === 1 ? "error" : "errors"} to save`
      : changes > 0
        ? `${changes} unsaved ${changes === 1 ? "change" : "changes"}`
        : justSaved
          ? "All changes saved"
          : "Up to date";

  return (
    <>
      <PageHeader
        title="Settings"
        actions={
          <>
            <span className={cn("text-[13px]", errorCount > 0 ? "text-critical-text" : "text-muted")}>{status}</span>
            {changes > 0 && (
              <Button variant="secondary" className="h-10 px-4.5 text-[13.5px] font-normal" onClick={() => setForm(saved)}>
                Discard
              </Button>
            )}
            <Button className="h-10 gap-2 px-4.5 text-[13.5px] font-normal" disabled={changes === 0 || errorCount > 0} onClick={save}>
              <Check className="size-4" strokeWidth={1.75} />
              Save changes
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_minmax(0,1fr)] 2xl:grid-cols-[300px_minmax(0,1fr)_minmax(0,1fr)] pt-5.25 pb-10">
        <SettingsNav className="hidden h-full lg:row-span-2 lg:flex 2xl:row-span-1" />

        <div className="flex flex-col gap-5">
          <BuildingProfileCard form={form} errors={errors} onChange={update} />
          <TariffCard form={form} errors={errors} onChange={update} />
        </div>

        <div className="flex flex-col gap-5 lg:col-start-2 2xl:col-start-auto">
          <TeamCard form={form} onChange={update} />
          <IntegrationsCard className="flex-1" />
        </div>
      </div>
    </>
  );
}