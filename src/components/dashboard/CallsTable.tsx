"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import {
  Phone,
  PhoneOutgoing,
  PhoneIncoming,
  Search,
  Filter,
  Download,
  ChevronUp,
  ChevronDown,
  ArrowUpDown,
} from "lucide-react";
import { callsData, leadsData, type Call, type Lead } from "@/lib/mock-data";

type Tab = "calls" | "leads";
type SortDir = "asc" | "desc" | null;

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`badge badge-${status}`}>
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: "currentColor",
          display: "inline-block",
        }}
      />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function ScoreBadge({ score }: { score: number }) {
  if (score === 0)
    return (
      <span style={{ color: "var(--text-muted)", fontSize: 12 }}>—</span>
    );
  const color =
    score >= 85 ? "#10b981" : score >= 65 ? "#f59e0b" : "#ef4444";
  return (
    <div
      className="score-badge"
      style={{ background: `${color}18`, border: `1px solid ${color}30`, color }}
    >
      {score}
    </div>
  );
}

export default function CallsTable() {
  const tableRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<Tab>("calls");
  const [search, setSearch] = useState("");
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        tableRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", delay: 0.8 }
      );
    });
    return () => ctx.revert();
  }, []);

  // Animate rows when tab changes or filter changes
  const animateRows = useCallback(() => {
    gsap.fromTo(
      ".table-row",
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out" }
    );
  }, []);

  useEffect(() => {
    animateRows();
  }, [tab, search, page, animateRows]);

  const handleSort = (col: string) => {
    if (sortCol === col) {
      setSortDir((d) => (d === "asc" ? "desc" : d === "desc" ? null : "asc"));
      if (sortDir === "desc") setSortCol(null);
    } else {
      setSortCol(col);
      setSortDir("asc");
    }
  };

  // ── Calls Data ─────────────────────────────────────────────────────────
  let filteredCalls = callsData.filter(
    (c) =>
      c.caller.toLowerCase().includes(search.toLowerCase()) ||
      c.tenant.toLowerCase().includes(search.toLowerCase()) ||
      c.status.toLowerCase().includes(search.toLowerCase())
  );

  if (sortCol && sortDir) {
    filteredCalls = [...filteredCalls].sort((a, b) => {
      const key = sortCol as keyof typeof a;
      const aVal = a[key] as string | number;
      const bVal = b[key] as string | number;
      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }

  const callPages = Math.ceil(filteredCalls.length / PER_PAGE);
  const pagedCalls = filteredCalls.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // ── Leads Data ─────────────────────────────────────────────────────────
  let filteredLeads = leadsData.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.company.toLowerCase().includes(search.toLowerCase()) ||
      l.status.toLowerCase().includes(search.toLowerCase())
  );

  const SortIcon = ({ col }: { col: string }) => {
    if (sortCol !== col) return <ArrowUpDown size={11} style={{ opacity: 0.4 }} />;
    return sortDir === "asc" ? (
      <ChevronUp size={11} style={{ color: "var(--accent-cyan)" }} />
    ) : (
      <ChevronDown size={11} style={{ color: "var(--accent-cyan)" }} />
    );
  };

  return (
    <div
      ref={tableRef}
      className="rounded-2xl overflow-hidden"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Header */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 p-5"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: "var(--bg-elevated)" }}>
          {(["calls", "leads"] as Tab[]).map((t) => (
            <button
              key={t}
              id={`tab-${t}`}
              onClick={() => {
                setTab(t);
                setPage(1);
                setSearch("");
              }}
              className="relative px-4 py-2 rounded-lg font-semibold transition-all duration-300"
              style={{
                fontSize: 13,
                background: tab === t ? "var(--bg-card)" : "transparent",
                color: tab === t ? "var(--accent-cyan)" : "var(--text-muted)",
                border: tab === t ? "1px solid var(--border)" : "1px solid transparent",
                boxShadow: tab === t ? "0 2px 8px rgba(0,0,0,0.2)" : "none",
              }}
            >
              {t === "calls" ? "Calls" : "Leads"}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search
              size={13}
              style={{
                position: "absolute",
                left: 10,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-muted)",
              }}
            />
            <input
              id="table-search"
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-sm)",
                color: "var(--text-primary)",
                padding: "7px 10px 7px 30px",
                fontSize: 12,
                width: 180,
                outline: "none",
              }}
            />
          </div>

          <button id="table-filter" className="btn-ghost" style={{ fontSize: 12, padding: "7px 12px" }}>
            <Filter size={13} />
            Filter
          </button>

          <button id="table-export" className="btn-ghost" style={{ fontSize: 12, padding: "7px 12px" }}>
            <Download size={13} />
            Export
          </button>
        </div>
      </div>

      {/* Calls Table */}
      {tab === "calls" && (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                {[
                  { label: "Caller", col: "caller" },
                  { label: "Tenant", col: "tenant" },
                  { label: "Type", col: "type" },
                  { label: "Duration", col: "duration" },
                  { label: "Status", col: "status" },
                  { label: "Score", col: "score" },
                  { label: "Time", col: "timestamp" },
                ].map(({ label, col }) => (
                  <th
                    key={col}
                    style={{ cursor: "pointer" }}
                    onClick={() => handleSort(col)}
                  >
                    <div className="flex items-center gap-1.5">
                      {label}
                      <SortIcon col={col} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pagedCalls.map((call, i) => (
                <tr key={call.id} className="table-row">
                  <td>
                    <div className="flex items-center" style={{ gap: 12 }}>
                      <div
                        style={{
                          width: 38, height: 38,
                          borderRadius: "50%",
                          background: `hsl(${(i * 67 + 180) % 360}, 60%, 40%)`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0,
                          border: `1.5px solid hsl(${(i * 67 + 180) % 360}, 60%, 55%)`,
                          boxShadow: `0 0 10px hsl(${(i * 67 + 180) % 360}, 60%, 40%)30`,
                        }}
                      >
                        {call.caller.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: 14, marginBottom: 4 }}>
                          {call.caller}
                        </div>
                        <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1 }}>
                          {call.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: "var(--text-secondary)", fontSize: 13 }}>
                    {call.tenant}
                  </td>
                  <td>
                    <div
                      className="flex items-center gap-1.5"
                      style={{
                        fontSize: 12,
                        color:
                          call.type === "inbound"
                            ? "var(--accent-cyan)"
                            : "#a78bfa",
                      }}
                    >
                      {call.type === "inbound" ? (
                        <PhoneIncoming size={13} />
                      ) : (
                        <PhoneOutgoing size={13} />
                      )}
                      {call.type.charAt(0).toUpperCase() + call.type.slice(1)}
                    </div>
                  </td>
                  <td style={{ fontFamily: "monospace", fontSize: 13 }}>
                    {call.duration}
                  </td>
                  <td>
                    <StatusBadge status={call.status} />
                  </td>
                  <td>
                    <ScoreBadge score={call.score} />
                  </td>
                  <td style={{ color: "var(--text-muted)", fontSize: 12 }}>
                    {call.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          {callPages > 1 && (
            <div
              className="flex items-center justify-between px-5 py-3"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                Showing {(page - 1) * PER_PAGE + 1}–
                {Math.min(page * PER_PAGE, filteredCalls.length)} of{" "}
                {filteredCalls.length}
              </span>
              <div className="flex gap-1">
                {Array.from({ length: callPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 6,
                      border:
                        p === page
                          ? "1px solid var(--accent-cyan)"
                          : "1px solid var(--border)",
                      background:
                        p === page ? "rgba(0,212,255,0.1)" : "transparent",
                      color:
                        p === page ? "var(--accent-cyan)" : "var(--text-muted)",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Leads Table */}
      {tab === "leads" && (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Lead</th>
                <th>Company</th>
                <th>Status</th>
                <th>Deal Value</th>
                <th>Source</th>
                <th>Last Contact</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead, i) => (
                <tr key={lead.id} className="table-row">
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          background: `hsl(${(i * 89 + 240) % 360}, 60%, 45%)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 10,
                          fontWeight: 700,
                          color: "#fff",
                          flexShrink: 0,
                        }}
                      >
                        {lead.avatar}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13, color: "var(--text-primary)" }}>
                          {lead.name}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                          {lead.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: "var(--text-secondary)", fontSize: 13 }}>
                    {lead.company}
                  </td>
                  <td>
                    <StatusBadge status={lead.status} />
                  </td>
                  <td>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: lead.status === "converted" ? "#10b981" : "var(--text-primary)",
                      }}
                    >
                      ₹{lead.value.toLocaleString()}
                    </span>
                  </td>
                  <td>
                    <span
                      style={{
                        fontSize: 11,
                        padding: "3px 8px",
                        borderRadius: 999,
                        background: "var(--bg-elevated)",
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {lead.source}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-muted)", fontSize: 12 }}>
                    {lead.lastContact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
