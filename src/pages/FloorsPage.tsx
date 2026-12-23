import { PageHeader } from "../components/layouts/PageHeader";
import { Card } from "../components/ui/Card";

export function FloorsPage() {
  return (
    <div className="flex flex-col gap-7">
      <PageHeader title="Floors" />
      <Card>
        <p className="text-muted">Konten halaman Floors menyusul.</p>
      </Card>
    </div>
  );
}