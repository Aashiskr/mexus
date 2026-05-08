import DashboardShell from "@/components/layout/DashboardShell";
export const metadata = { title: "Notifications — Maxsas AI Dashboard" };
export default function NotificationsPage() {
  return <DashboardShell title="Notifications" subtitle="Your alerts and system notifications"><div style={{ color: "var(--text-muted)", fontSize: 14, padding: 40, textAlign: "center" }}>All notifications will appear here.</div></DashboardShell>;
}
