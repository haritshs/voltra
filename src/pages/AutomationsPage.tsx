import { PageHeader } from "../components/layouts/PageHeader";
import { Card } from "../components/ui/Card";

export function AutomationsPage() {
  return (
    <div className="flex flex-col gap-7">
      <PageHeader title="Automations" />
      <Card>
        <p className="text-muted">Konten halaman Floors menyusul.</p>
      </Card>
    </div>
  );
}