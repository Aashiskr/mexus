import DashboardShell from "@/components/layout/DashboardShell";
import CallsTable from "@/components/dashboard/CallsTable";

export const metadata = {
  title: "Calls & Leads — Maxsas AI Dashboard",
};

export default function CallsPage() {
  return (
    <DashboardShell
      title="Calls & Leads"
      subtitle="All call logs and lead pipeline — sorted, filtered, and searchable"
    >
      <CallsTable />
    </DashboardShell>
  );
}
