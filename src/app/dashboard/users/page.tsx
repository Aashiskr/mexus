import DashboardShell from "@/components/layout/DashboardShell";

export const metadata = { title: "Users — Maxsas AI Dashboard" };

const users = [
  { name: "Anubhav Sharma", email: "anubhav@maxsas.ai", role: "Founder / Admin", tenant: "Maxsas AI", status: "active", avatar: "AN", joined: "Jan 2024" },
  { name: "Priya Patel", email: "priya@techcorp.in", role: "Tenant Admin", tenant: "TechCorp India", status: "active", avatar: "PP", joined: "Feb 2024" },
  { name: "Ravi Kumar", email: "ravi@healthbridge.in", role: "Manager", tenant: "HealthBridge", status: "active", avatar: "RK", joined: "Mar 2024" },
  { name: "Meena Iyer", email: "meena@finedge.io", role: "Agent", tenant: "FinEdge Solutions", status: "inactive", avatar: "MI", joined: "Apr 2024" },
  { name: "Karan Malhotra", email: "karan@retailpulse.com", role: "Tenant Admin", tenant: "RetailPulse", status: "active", avatar: "KM", joined: "Jun 2024" },
];

const colors = ["#00d4ff", "#7c3aed", "#10b981", "#f59e0b", "#ec4899"];

export default function UsersPage() {
  return (
    <DashboardShell title="Users" subtitle="Manage platform users, roles, and permissions">
      <div className="rounded-2xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Tenant</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.email}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: "50%", background: colors[i % colors.length], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff", flexShrink: 0 }}>{u.avatar}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ color: "var(--text-secondary)", fontSize: 13 }}>{u.role}</td>
                <td style={{ fontSize: 13 }}><span style={{ padding: "3px 8px", borderRadius: 6, background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}>{u.tenant}</span></td>
                <td><span className={`badge badge-${u.status}`}>{u.status}</span></td>
                <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{u.joined}</td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn-ghost" style={{ fontSize: 11, padding: "4px 10px" }}>Edit</button>
                    <button style={{ fontSize: 11, padding: "4px 10px", borderRadius: 6, border: "1px solid rgba(239,68,68,0.3)", background: "rgba(239,68,68,0.08)", color: "#ef4444", cursor: "pointer" }}>Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
