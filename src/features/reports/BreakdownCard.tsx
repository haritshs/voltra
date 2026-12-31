import { Card } from "../../components/ui/Card";
import { cn } from "../../lib/cn";
import type { SystemShare, TenantCost } from "../../types/energy";

type BreakdownCardProps = {
  systems: SystemShare[];
  tenants: TenantCost[];
  tenantCount: number;
  totalCostJt: number;
  className?: string;
};

export function BreakdownCard({ systems, tenants, tenantCount, totalCostJt, className }: BreakdownCardProps) {
  const totalMwh = systems.reduce((sum, item) => sum + item.mwh, 0);
  const topCost = Math.max(...tenants.map((tenant) => tenant.costJt));

  return (
    <Card className={cn("pt-6.5 pb-6", className)}>
      <div className="grid grid-cols-[1fr_1px_1fr] gap-7">
        <section className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1">
            <h2 className="text-base">By system</h2>
            <p className="text-[12px] text-muted">Share of {totalMwh} MWh</p>
          </div>
          <div className="flex h-3.5 gap-0.75">
            {systems.map((item) => (
              <span key={item.label} className="basis-0 rounded-[5px]" style={{ flexGrow: item.mwh, backgroundColor: item.color }} />
            ))}
          </div>
          <ul className="flex flex-col gap-2.25">
            {systems.map((item) => (
              <li key={item.label} className="grid grid-cols-[auto_1fr_auto_40px] items-center gap-2 text-[13px]">
                <span className="size-2.25 rounded-[3px]" style={{ backgroundColor: item.color }} />
                <span className="text-body">{item.label}</span>
                <span>{item.mwh} MWh</span>
                <span className="text-right text-[12px] text-muted">{Math.round((item.mwh / totalMwh) * 100)}%</span>
              </li>
            ))}
          </ul>
        </section>

        <span className="hidden bg-[#eef0f3] md:block" />

        <section className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1">
            <h2 className="text-base">Cost by tenant</h2>
            <p className="text-[12px] text-muted">
              Top {tenants.length} of {tenantCount} · Rp {totalCostJt} jt total
            </p>
          </div>
          <ul className="flex flex-col gap-3">
            {tenants.map((tenant, i) => (
              <li key={tenant.name} className="flex flex-col gap-1.5">
                <span className="flex items-center justify-between text-[13px]">
                  <span className="flex items-baseline gap-1.5">
                    {tenant.name}
                    <span className="text-[11px] text-muted">{tenant.detail}</span>
                  </span>
                  Rp {tenant.costJt} jt
                </span>
                <span className="h-1.5 overflow-hidden rounded-full bg-[#f1f2f5]">
                  <span
                    className={cn("block h-full rounded-full", i === 0 ? "bg-accent" : "bg-normal")}
                    style={{ width: `${(tenant.costJt / topCost) * 94}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Card>
  );
}