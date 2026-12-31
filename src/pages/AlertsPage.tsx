import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { PageControls } from "../components/layouts/PageControls";
import { PageHeader } from "../components/layouts/PageHeader";
import { Button } from "../components/ui/Button";
import { alertDetails, alerts, currentUser, hourlyAlerts, people, rules, views } from "../data/alerts";
import { AlertDetailCard } from "../features/alerts/AlertDetailCard";
import { AlertInboxCard } from "../features/alerts/AlertInboxCard";
import { AlertSummaryCard } from "../features/alerts/AlertSummaryCard";
import { ViewsRulesCard } from "../features/alerts/ViewsRulesCard";
import { QuickControls } from "../features/overview/QuickControls";
import type { AlertItem, AlertState, ViewId } from "../types/energy";
import { ThreeColumnLayout } from "../components/layouts/ThreeColumnLayout";

function matchesView(view: ViewId | null, alert: AlertItem) {
  if (view === "mine") return alert.assignee === currentUser;
  if (view === "critical") return alert.severity === "critical";
  if (view === "after-hours") return alert.tags.includes("after-hours");
  if (view === "offline") return alert.tags.includes("offline");
  return true;
}

export function AlertsPage() {
  const [items, setItems] = useState<AlertItem[]>(alerts);
  const [tab, setTab] = useState<AlertState>("open");
  const [view, setView] = useState<ViewId | null>(null);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>("AL-2291");

  const query = search.trim().toLowerCase();
  const filtered = items.filter(
    (alert) =>
      matchesView(view, alert) &&
      (!query || [alert.title, alert.id, alert.location, alert.device].some((text) => text.toLowerCase().includes(query))),
  );
  const visible = filtered.filter((alert) => alert.state === tab);

  const tabCounts: Record<AlertState, number> = {
    open: filtered.filter((alert) => alert.state === "open").length,
    acknowledged: filtered.filter((alert) => alert.state === "acknowledged").length,
    resolved: filtered.filter((alert) => alert.state === "resolved").length,
  };

  const openItems = items.filter((alert) => alert.state === "open");
  const viewCounts = Object.fromEntries(
    views.map((item) => [item.id, openItems.filter((alert) => matchesView(item.id, alert)).length]),
  ) as Record<ViewId, number>;

  const setAlertState = (id: string, state: AlertState) =>
    setItems((prev) => prev.map((alert) => (alert.id === id ? { ...alert, state } : alert)));

  const acknowledgeAll = () =>
    setItems((prev) => prev.map((alert): AlertItem => (alert.state === "open" ? { ...alert, state: "acknowledged" } : alert)));

  const selected = items.find((alert) => alert.id === selectedId) ?? null;

  return (
    <>
      <PageHeader
        title="Alerts"
        actions={
          <PageControls>
            <Button className="h-10 gap-2 px-4.5 text-[13.5px] font-normal">
              <SlidersHorizontal className="size-4" strokeWidth={1.75} />
              Alert rules
            </Button>
          </PageControls>
        }
      />

      <ThreeColumnLayout
        className="items-start"
        left={
          <>
            <AlertSummaryCard hourly={hourlyAlerts} />
            <ViewsRulesCard
              views={views}
              counts={viewCounts}
              selected={view}
              onSelect={setView}
              rules={rules}
              className="flex-1"
            />
          </>
        }
        main={
          <>
            <AlertInboxCard
            alerts={visible}
            tab={tab}
            onTabChange={setTab}
            tabCounts={tabCounts}
            search={search}
            onSearchChange={setSearch}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onAcknowledgeAll={acknowledgeAll}
            className="flex-1"
          />
          </>
        }
        right={
          <>
            <AlertDetailCard
            key={selectedId ?? "none"}
            alert={selected}
            detail={selectedId ? alertDetails[selectedId] : undefined}
            assignee={selected?.assignee ? people[selected.assignee] : null}
            onStateChange={(state) => selectedId && setAlertState(selectedId, state)}
            onClose={() => setSelectedId(null)}
            className="flex-1"
          />
          </>
        }
      />
      <QuickControls className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2" />
    </>
  );
}