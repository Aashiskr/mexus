import DashboardShell from "@/components/layout/DashboardShell";
import RevenueChart from "@/components/dashboard/RevenueChart";

export const metadata = {
  title: "Analytics — Maxsas AI Dashboard",
};

export default function AnalyticsPage() {
  return (
    <DashboardShell
      title="Analytics"
      subtitle="Revenue trends, call volume, and performance insights"
    >
      <RevenueChart />
    </DashboardShell>
  );
}
