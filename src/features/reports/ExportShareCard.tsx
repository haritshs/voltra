import { useState } from "react";
import type { FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import { Check, Download, FileText, Link, Plus, Sheet, Table, X } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { CardHeader } from "../../components/ui/CardHeader";
import { Switch } from "../../components/ui/Switch";
import { cn } from "../../lib/cn";
import { downloadCsv } from "../../lib/download";
import type { MonthlyReport } from "../../data/reports";
import type { ExportFormat } from "../../types/energy";

const formats: { value: ExportFormat; label: string; icon: LucideIcon }[] = [
  { value: "pdf", label: "PDF", icon: FileText },
  { value: "excel", label: "Excel", icon: Sheet },
  { value: "csv", label: "CSV", icon: Table },
];

type ExportShareCardProps = {
  data: MonthlyReport | null;
  sections: { id: string; label: string; on: boolean }[];
  defaultRecipients: string[];
  className?: string;
};

export function ExportShareCard({ data, sections, defaultRecipients, className }: ExportShareCardProps) {
  const [format, setFormat] = useState<ExportFormat>("pdf");
  const [included, setIncluded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(sections.map((section) => [section.id, section.on])),
  );
  const [recipients, setRecipients] = useState(defaultRecipients);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");
  const [scheduled, setScheduled] = useState(true);
  const [copied, setCopied] = useState(false);

  const hasSection = Object.values(included).some(Boolean);
  const formatLabel = formats.find((item) => item.value === format)?.label ?? "PDF";

  const addRecipient = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = draft.trim();
    if (name && !recipients.includes(name)) setRecipients([...recipients, name]);
    setDraft("");
    setAdding(false);
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    if (!data) return;
    if (format === "pdf") {
      window.print();
      return;
    }
    const rows: (string | number)[][] = [["Section", "Item", "Value", "Unit"]];
    if (included.summary) data.kpis.forEach((kpi) => rows.push(["Summary", kpi.label, kpi.value, kpi.unit]));
    if (included.trend) data.trend.months.forEach((month, i) => rows.push(["Trend", month, data.trend.mwh[i], "MWh"]));
    if (included.systems) data.systems.forEach((item) => rows.push(["By system", item.label, item.mwh, "MWh"]));
    if (included.tenants) data.tenants.forEach((tenant) => rows.push(["Tenant cost", tenant.name, tenant.costJt, "Rp jt"]));
    downloadCsv("voltra-monthly-summary-dec-2026.csv", rows);
  };

  return (
    <Card className={cn("pt-6.5 pb-5.5", className)}>
      <CardHeader title="Export & Share" subtitle="Choose format and sections" />

      <div className="grid grid-cols-3 gap-2 pt-4.5">
        {formats.map((item) => {
          const isActive = item.value === format;
          const Icon = item.icon;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFormat(item.value)}
              className={cn(
                "flex h-15.75 flex-col items-center justify-center gap-1.5 rounded-2xl text-[12.5px] transition-colors",
                isActive ? "bg-ink text-white" : "bg-subtle hover:bg-[#eef0f3]",
              )}
            >
              <Icon className="size-4.25" strokeWidth={1.75} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2.5 pt-4">
        <span className="text-[12.5px] text-muted">Include</span>
        {sections.map((section) => {
          const isOn = included[section.id];
          return (
            <button
              key={section.id}
              type="button"
              role="checkbox"
              aria-checked={isOn}
              onClick={() => setIncluded((prev) => ({ ...prev, [section.id]: !prev[section.id] }))}
              className="flex items-center gap-2.5 text-left"
            >
              <span
                className={cn(
                  "flex size-5 items-center justify-center rounded-md transition-colors",
                  isOn ? "bg-ink text-white" : "border-[1.5px] border-[#d5d9e1] bg-white",
                )}
              >
                {isOn && <Check className="size-3" strokeWidth={2.5} />}
              </span>
              <span className={cn("text-[13px]", !isOn && "text-muted")}>{section.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2 pt-4">
        <span className="text-[12.5px] text-muted">Send to</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {recipients.map((name) => (
            <span key={name} className="flex h-6.25 items-center gap-1 rounded-full bg-[#f1f2f5] pr-1.5 pl-2.5 text-[12px]">
              {name}
              <button
                type="button"
                aria-label={`Remove ${name}`}
                onClick={() => setRecipients(recipients.filter((item) => item !== name))}
                className="rounded-full p-0.5 text-muted hover:bg-white hover:text-ink"
              >
                <X className="size-2.5" strokeWidth={2} />
              </button>
            </span>
          ))}
          {adding ? (
            <form onSubmit={addRecipient}>
              <input
                autoFocus
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onBlur={() => setAdding(false)}
                onKeyDown={(event) => event.key === "Escape" && setAdding(false)}
                placeholder="Team or email"
                className="h-6.75 w-32 rounded-full border border-line px-2.5 text-[12px] outline-none focus:border-ink"
              />
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="flex h-6.75 items-center gap-1 rounded-full border border-dashed border-[#d5d9e1] px-2.5 text-[12px] text-secondary hover:border-ink hover:text-ink"
            >
              <Plus className="size-2.75" strokeWidth={2} />
              Add
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-2xl bg-subtle px-3.5 py-3">
        <span className="flex flex-col gap-0.5">
          <span className="text-[13px]">Send every month</span>
          <span className="text-[11.5px] text-muted">{scheduled ? "Next: 1 Jan 2027 · 08:00" : "Paused"}</span>
        </span>
        <Switch checked={scheduled} label="Send this report every month" onChange={setScheduled} />
      </div>

      <div className="mt-auto flex gap-2 pt-4">
        <Button variant="secondary" className="h-10.75 flex-1 gap-1.75 border-[#dde0e5] text-[13.5px] font-normal" onClick={copyLink}>
          {copied ? <Check className="size-3.5" strokeWidth={2} /> : <Link className="size-3.5" strokeWidth={1.75} />}
          {copied ? "Copied" : "Copy link"}
        </Button>
        <Button className="h-10.75 flex-1 gap-1.75 text-[13.5px] font-normal" disabled={!data || !hasSection} onClick={download}>
          <Download className="size-3.5" strokeWidth={1.75} />
          Download {formatLabel}
        </Button>
      </div>
    </Card>
  );
}