import { useState } from "react";
import type { FormEvent } from "react";
import { Check, MousePointerClick, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { IconButton } from "../../components/ui/IconButton";
import { cn } from "../../lib/cn";
import type { ActivityEvent, AlertDetail, AlertItem, AlertState, Person } from "../../types/energy";
import { severityStyles } from "./alertVisuals";

type AlertDetailCardProps = {
  alert: AlertItem | null;
  detail?: AlertDetail;
  assignee: Person | null;
  onStateChange: (state: AlertState) => void;
  onClose: () => void;
  className?: string;
};

const stateLabel: Record<AlertState, string> = {
  open: "open",
  acknowledged: "acknowledged",
  resolved: "resolved",
};

export function AlertDetailCard({ alert, detail, assignee, onStateChange, onClose, className }: AlertDetailCardProps) {
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [note, setNote] = useState("");
  const [fixApplied, setFixApplied] = useState(false);

  const cardClass = cn("gap-4 bg-white/88 px-6.5 pt-6 pb-5.5", className);

  if (!alert) {
    return (
      <Card className={cn(cardClass, "items-center justify-center text-center")}>
        <span className="flex size-12 items-center justify-center rounded-full bg-chip">
          <MousePointerClick className="size-5" strokeWidth={1.75} />
        </span>
        <p className="text-[19px]">Select an alert</p>
        <p className="max-w-60 text-[12.5px] text-muted">Pick an alert from the inbox to see its impact and history.</p>
      </Card>
    );
  }

  const style = severityStyles[alert.severity];
  const addEvent = (event: ActivityEvent) => setEvents((prev) => [...prev, event]);

  const changeState = (state: AlertState, title: string) => {
    addEvent({ title, detail: "by Rina Prasetyo", time: "Now" });
    onStateChange(state);
  };

  const submitNote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = note.trim();
    if (!text) return;
    addEvent({ title: "Note · Rina Prasetyo", detail: text, time: "Now" });
    setNote("");
  };

  const history = [
    ...(detail?.activity ?? []).filter((item) => alert.state === "open" || item.tone !== "pending"),
    ...events,
  ];

  return (
    <Card className={cardClass}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2">
          <span className={cn("flex h-5 items-center gap-1.25 rounded-full pr-2.5 pl-2 text-[11.5px]", style.soft, style.text)}>
            <span className={cn("size-1.5 rounded-full", style.dot)} />
            {style.label}
          </span>
          <span className="text-[11.5px] text-muted">
            #{alert.id} · {stateLabel[alert.state]}
            {alert.state === "open" && detail ? ` ${detail.openFor}` : ""}
          </span>
        </span>
        <IconButton label="Close details" outline className="size-8.5" onClick={onClose}>
          <X className="size-3.25" strokeWidth={1.75} />
        </IconButton>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-[23px] leading-[29px]">{alert.title}</h2>
        <p className="text-[12.5px] text-muted">
          {alert.location} · {alert.device}
        </p>
      </div>

      {detail ? (
        <>
          <div className="grid grid-cols-3 gap-2">
            {detail.impacts.map((impact) => (
              <div key={impact.label} className="flex flex-col gap-0.75 rounded-[14px] bg-subtle px-3 py-2.5">
                <span className="text-[11px] text-muted">{impact.label}</span>
                <span className="flex items-baseline gap-0.5">
                  {impact.prefix && <span className="text-[11px] font-light text-faint">{impact.prefix}</span>}
                  <span className="text-[18px] leading-[23px]">{impact.value}</span>
                  <span className="text-[11px] font-light text-faint">{impact.unit}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 rounded-[18px] bg-linear-130 from-[#fad36a] via-[#f8e7bc] to-[#c6d5f8] p-4">
            <span className="flex items-center gap-1.5 text-[12.5px] text-[#5c553f]">
              <Sparkles className="size-3.5" strokeWidth={1.75} />
              Suggested fix
            </span>
            <p className="text-base leading-[22px]">{detail.fix.text}</p>
            <div className="flex items-center gap-3">
              <Button
                className="h-8 px-3.5 text-[12.5px] font-normal"
                disabled={fixApplied}
                onClick={() => {
                  setFixApplied(true);
                  addEvent({ title: "Fix applied", detail: "AHU-17B off · 19:00 schedule created", time: "Now" });
                }}
              >
                {fixApplied ? "Fix applied" : "Apply fix"}
              </Button>
              <span className="text-[12px] text-[#5c553f]">{detail.fix.saving}</span>
            </div>
          </div>
        </>
      ) : (
        <p className="rounded-[14px] bg-subtle px-3.5 py-3 text-[12.5px] text-secondary">{alert.description}</p>
      )}

      {history.length > 0 && (
        <div className="flex flex-col">
          <span className="pb-2.5 text-[13.5px] font-medium">Activity</span>
          {history.map((item, i) => {
            const isLast = i === history.length - 1;
            return (
              <div key={`${item.title}-${i}`} className="flex gap-3">
                <div className="flex w-3 flex-col items-center">
                  <span
                    className={cn(
                      "mt-0.75 size-2.5 shrink-0 rounded-full",
                      item.tone === "critical" && "bg-critical-text",
                      item.tone === "pending" && "border-[1.5px] border-[#c9cdd4] bg-white",
                      !item.tone && "bg-ink",
                    )}
                  />
                  {!isLast && <span className="my-1 w-0.5 flex-1 bg-[#e2e4e8]" />}
                </div>
                <div className={cn("flex flex-1 flex-col gap-0.5", !isLast && "pb-3")}>
                  <span className="flex items-center justify-between">
                    <span className={cn("text-[13px]", item.tone === "pending" && "text-secondary")}>{item.title}</span>
                    <span className="text-[11.5px] text-faint">{item.time}</span>
                  </span>
                  <span className="text-[11.5px] text-muted">{item.detail}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-auto flex flex-col gap-3">
        <div className="flex items-center gap-3 rounded-2xl bg-subtle px-3 py-2.5">
          <span className="flex size-8.5 shrink-0 items-center justify-center rounded-full bg-linear-135 from-[#fbd86a] to-[#a9c1f5] text-[12px] font-medium">
            {assignee?.initials ?? "?"}
          </span>
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="text-[13.5px]">{assignee?.name ?? "Unassigned"}</span>
            <span className="text-[11.5px] text-muted">{assignee?.role ?? "No one is handling this yet"}</span>
          </span>
          <button type="button" className="text-[12.5px] text-info hover:underline">
            {assignee ? "Reassign" : "Assign"}
          </button>
        </div>

        <form onSubmit={submitNote} className="flex h-11 items-center gap-2 rounded-full border border-line bg-white pr-1.25 pl-4">
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Add a note for the team…"
            className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-faint"
          />
          <IconButton type="submit" label="Send note" className="size-8.5 bg-[#f1f2f5]">
            <Send className="size-3.5" strokeWidth={1.75} />
          </IconButton>
        </form>

        <div className="flex gap-2">
          {alert.state === "resolved" ? (
            <Button variant="secondary" className="h-10.75 flex-1 gap-1.75 text-[13.5px] font-normal" onClick={() => changeState("open", "Reopened")}>
              <RotateCcw className="size-3.5" strokeWidth={1.75} />
              Reopen
            </Button>
          ) : (
            <>
              <Button
                variant="secondary"
                className="h-10.75 flex-1 border-[#dde0e5] text-[13.5px] font-normal"
                disabled={alert.state === "acknowledged"}
                onClick={() => changeState("acknowledged", "Acknowledged")}
              >
                {alert.state === "acknowledged" ? "Acknowledged" : "Acknowledge"}
              </Button>
              <Button className="h-10.75 flex-1 gap-1.75 text-[13.5px] font-normal" onClick={() => changeState("resolved", "Resolved")}>
                <Check className="size-3.5" strokeWidth={1.75} />
                Resolve
              </Button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}