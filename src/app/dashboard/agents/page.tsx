import DashboardShell from "@/components/layout/DashboardShell";
import { Sparkles, Bot, Zap, TrendingUp } from "lucide-react";

export const metadata = { title: "AI Agents — Maxsas AI Dashboard" };

const agents = [
  { name: "SalesBot Pro", status: "active", calls: 2840, accuracy: 94, color: "#00d4ff", tenant: "TechCorp India" },
  { name: "SupportAgent v2", status: "active", calls: 1920, accuracy: 88, color: "#7c3aed", tenant: "HealthBridge" },
  { name: "LeadQualifier", status: "training", calls: 340, accuracy: 71, color: "#f59e0b", tenant: "RetailPulse" },
  { name: "AppointmentBot", status: "active", calls: 1100, accuracy: 91, color: "#10b981", tenant: "FinEdge Solutions" },
  { name: "HRScreener", status: "inactive", calls: 0, accuracy: 0, color: "#64748b", tenant: "EduNext" },
];

export default function AgentsPage() {
  return (
    <DashboardShell title="AI Agents" subtitle="Manage and monitor all deployed AI voice agents">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {agents.map((agent, i) => (
          <div
            key={agent.name}
            className="rounded-2xl p-5 relative overflow-hidden"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: agent.color, opacity: 0.07, filter: "blur(15px)" }} />
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div style={{ width: 42, height: 42, borderRadius: 12, background: `${agent.color}18`, border: `1px solid ${agent.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Bot size={18} style={{ color: agent.color }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>{agent.name}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{agent.tenant}</div>
                </div>
              </div>
              <span className={`badge badge-${agent.status === "training" ? "pending" : agent.status}`}>{agent.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div style={{ background: "var(--bg-elevated)", borderRadius: 10, padding: "10px 14px" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Total Calls</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-space)" }}>{agent.calls.toLocaleString()}</div>
              </div>
              <div style={{ background: "var(--bg-elevated)", borderRadius: 10, padding: "10px 14px" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Accuracy</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: agent.accuracy > 85 ? "#10b981" : agent.accuracy > 70 ? "#f59e0b" : "var(--text-muted)", fontFamily: "var(--font-space)" }}>{agent.accuracy > 0 ? `${agent.accuracy}%` : "—"}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
