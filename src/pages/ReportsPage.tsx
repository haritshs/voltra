import { useState } from "react";
import { Plus } from "lucide-react";
import { PageControls } from "../components/layouts/PageControls";
import { PageHeader } from "../components/layouts/PageHeader";
import { Button } from "../components/ui/Button";
import { defaultRecipients, exportSections, monthlyReport, reports, schedules } from "../data/reports";
import { QuickControls } from "../features/overview/QuickControls";
import { BreakdownCard } from "../features/reports/BreakdownCard";
import { ExportShareCard } from "../features/reports/ExportShareCard";
import { HighlightsCard } from "../features/reports/HighlightsCard";
import { ReportLibraryCard } from "../features/reports/ReportLibraryCard";
import { ReportPreviewCard } from "../features/reports/ReportPreviewCard";
import { ScheduledCard } from "../features/reports/ScheduledCard";

export function ReportsPage() {
  const [selectedId, setSelectedId] = useState("monthly");
  const selected = reports.find((report) => report.id === selectedId) ?? reports[0];
  const data = selected.id === "monthly" ? monthlyReport : null;

  return (
    <>
      <PageHeader
        title="Reports"
        actions={
          <PageControls dateLabel="December 2026">
            <Button className="h-10 gap-2 px-4.5 text-[13.5px] font-normal">
              <Plus className="size-4" strokeWidth={1.75} />
              New report
            </Button>
          </PageControls>
        }
      />

      <div className="grid grid-cols-[420px_minmax(0,1fr)_399px] gap-5 pt-5.25 pb-24">
        <div className="flex flex-col gap-5">
          <ReportLibraryCard
            reports={reports}
            scheduledCount={schedules.length}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
          <ScheduledCard schedules={schedules} className="flex-1" />
        </div>

        <div className="flex flex-col gap-5">
          <ReportPreviewCard report={selected} data={data} />
          {data && (
            <BreakdownCard
              systems={data.systems}
              tenants={data.tenants}
              tenantCount={data.tenantCount}
              totalCostJt={data.totalCostJt}
              className="flex-1"
            />
          )}
        </div>

        <div className="flex flex-col gap-5">
          {data && <HighlightsCard month="December" {...data.highlights} />}
          <ExportShareCard
            data={data}
            sections={exportSections}
            defaultRecipients={defaultRecipients}
            className="flex-1"
          />
        </div>
      </div>

      <QuickControls className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 print:hidden" />
    </>
  );
}