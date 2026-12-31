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
import { ThreeColumnLayout } from "../components/layouts/ThreeColumnLayout";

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

      <ThreeColumnLayout
        className="items-start"
        left={
          <>
            <ReportLibraryCard
              reports={reports}
              scheduledCount={schedules.length}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <ScheduledCard schedules={schedules} className="flex-1" />
          </>
        }
        main={
          <>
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
          </>
        }
        right={
          <>
            {data && <HighlightsCard month="December" {...data.highlights} />}
            <ExportShareCard
              data={data}
              sections={exportSections}
              defaultRecipients={defaultRecipients}
              className="flex-1"
            />
          </>
        }
      />

      <QuickControls className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 print:hidden" />
    </>
  );
}