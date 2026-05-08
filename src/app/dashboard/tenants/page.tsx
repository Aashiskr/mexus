import DashboardShell from "@/components/layout/DashboardShell";
import TenantCards from "@/components/dashboard/TenantCards";

export const metadata = {
  title: "Tenants — Maxsas AI Dashboard",
};

export default function TenantsPage() {
  return (
    <DashboardShell
      title="Tenant Management"
      subtitle="Monitor all tenants, usage, plans, and revenue"
    >
      <TenantCards />
    </DashboardShell>
  );
}
