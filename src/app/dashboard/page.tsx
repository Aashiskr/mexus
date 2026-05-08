import DashboardShell from "@/components/layout/DashboardShell";
import StatsCards from "@/components/dashboard/StatsCards";
import CallsTable from "@/components/dashboard/CallsTable";
import TenantCards from "@/components/dashboard/TenantCards";
import RevenueChart from "@/components/dashboard/RevenueChart";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import HeroBanner from "@/components/dashboard/HeroBanner";

export const metadata = {
  title: "Overview — Maxsas AI Dashboard",
  description: "Maxsas AI admin overview — calls, leads, tenants, and revenue.",
};

export default function DashboardPage() {
  return (
    <DashboardShell
      title="Dashboard Overview"
      subtitle="Welcome back, Anubhav — here's what's happening today"
    >
      {/* Hero Banner */}
      <HeroBanner />

      {/* Stats Row */}
      <StatsCards />

      {/* Charts Row */}
      <div style={{ marginTop: 20 }}>
        <RevenueChart />
      </div>

      {/* Table + Activity Feed */}
      <div
        className="grid grid-cols-1 xl:grid-cols-3 gap-4"
        style={{ marginTop: 20 }}
      >
        <div className="xl:col-span-2">
          <CallsTable />
        </div>
        <div>
          <ActivityFeed />
        </div>
      </div>

      {/* Tenant Overview */}
      <div style={{ marginTop: 20 }}>
        <TenantCards />
      </div>
    </DashboardShell>
  );
}
