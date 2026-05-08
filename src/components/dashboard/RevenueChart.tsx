"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  AreaChart, Area, BarChart, Bar, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import { revenueData, callVolumeData } from "@/lib/mock-data";
import { TrendingUp, BarChart3, ArrowUpRight } from "lucide-react";

function RevTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--bg-elevated)", border: "1px solid var(--border)",
      borderRadius: 12, padding: "12px 16px",
      boxShadow: "0 16px 48px rgba(0,0,0,0.6)",
    }}>
      <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        {label}
      </p>
      {payload.map((e: any) => (
        <div key={e.name} className="flex items-center gap-2" style={{ marginBottom: 4 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: e.color, boxShadow: `0 0 6px ${e.color}` }} />
          <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>
            {e.name === "revenue" ? "Revenue" : "Calls"}:
          </span>
          <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>
            {e.name === "revenue" ? `$${(e.value / 1000).toFixed(0)}K` : e.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

function BarTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--bg-elevated)", border: "1px solid var(--border)",
      borderRadius: 10, padding: "10px 14px",
      boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
    }}>
      <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{label}:00 hrs</p>
      <p className="font-space font-bold" style={{ fontSize: 20, color: "#a78bfa" }}>
        {payload[0]?.value}
        <span style={{ fontSize: 11, fontWeight: 400, color: "var(--text-muted)", marginLeft: 4 }}>calls</span>
      </p>
    </div>
  );
}

export default function RevenueChart() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo([leftRef.current, rightRef.current],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: "power3.out", delay: 0.35 }
      );
    });
    return () => ctx.revert();
  }, []);

  const maxCalls = Math.max(...callVolumeData.map(d => d.calls));
  const peakHour = callVolumeData.find(d => d.calls === maxCalls);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 mb-6">

      {/* ── Revenue Area Chart ─────────────────────── */}
      <div
        ref={leftRef}
        className="xl:col-span-3 rounded-2xl relative overflow-hidden"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)", padding: "24px" }}
      >
        <div className="shimmer absolute inset-0 rounded-2xl" />

        {/* Header */}
        <div className="flex items-start justify-between mb-5 relative">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <div style={{
                width: 34, height: 34, borderRadius: 9,
                background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <TrendingUp size={16} style={{ color: "#00d4ff", filter: "drop-shadow(0 0 5px #00d4ff)" }} />
              </div>
              <h2 className="font-space font-bold" style={{ fontSize: 17 }}>Revenue Overview</h2>
            </div>
            <p style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
              Monthly revenue & call volume — FY 2024–25
            </p>
          </div>
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4,
          }}>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{
              background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.18)",
            }}>
              <ArrowUpRight size={13} style={{ color: "#34d399" }} />
              <span style={{ fontSize: 13, color: "#34d399", fontWeight: 800 }}>+18.7% YoY</span>
            </div>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>vs $239K last year</span>
          </div>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={revenueData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#00d4ff" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gCalls" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#4a6080", fontWeight: 500 }}
              axisLine={false} tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: "#4a6080" }}
              axisLine={false} tickLine={false}
              tickFormatter={v => `$${v / 1000}K`}
              width={44}
            />
            <Tooltip content={<RevTooltip />} cursor={{ stroke: "rgba(0,212,255,0.15)", strokeWidth: 1 }} />
            <Area
              type="monotone" dataKey="revenue" stroke="#00d4ff" strokeWidth={2.5}
              fill="url(#gRev)" dot={false}
              activeDot={{ r: 5, fill: "#00d4ff", stroke: "#070c18", strokeWidth: 2, filter: "drop-shadow(0 0 6px #00d4ff)" }}
            />
            <Area
              type="monotone" dataKey="calls" stroke="#7c3aed" strokeWidth={2}
              fill="url(#gCalls)" dot={false}
              activeDot={{ r: 4, fill: "#7c3aed", stroke: "#070c18", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex items-center gap-6 mt-4 pt-4 relative" style={{ borderTop: "1px solid var(--border)" }}>
          {[
            { color: "#00d4ff", label: "Revenue", val: "$284.5K" },
            { color: "#7c3aed", label: "Call Volume", val: "51K calls" },
          ].map(l => (
            <div key={l.label} className="flex items-center gap-2">
              <div style={{ width: 24, height: 3, borderRadius: 999, background: l.color, boxShadow: `0 0 6px ${l.color}` }} />
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{l.label}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: l.color }}>{l.val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Call Volume Bar Chart ──────────────────── */}
      <div
        ref={rightRef}
        className="xl:col-span-2 rounded-2xl relative overflow-hidden"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)", padding: "24px" }}
      >
        <div className="shimmer absolute inset-0 rounded-2xl" />

        {/* Header */}
        <div className="mb-5 relative">
          <div className="flex items-center gap-3 mb-1.5">
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <BarChart3 size={16} style={{ color: "#a78bfa", filter: "drop-shadow(0 0 5px #7c3aed)" }} />
            </div>
            <h2 className="font-space font-bold" style={{ fontSize: 17 }}>Call Volume</h2>
          </div>
          <p style={{ fontSize: 12.5, color: "var(--text-muted)" }}>Hourly distribution — today</p>
        </div>

        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={callVolumeData} margin={{ top: 4, right: 4, bottom: 0, left: -22 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="hour"
              tick={{ fontSize: 10, fill: "#4a6080" }}
              axisLine={false} tickLine={false}
              tickFormatter={v => `${v}h`}
            />
            <YAxis tick={{ fontSize: 10, fill: "#4a6080" }} axisLine={false} tickLine={false} />
            <Tooltip content={<BarTooltip />} cursor={{ fill: "rgba(255,255,255,0.025)" }} />
            <Bar dataKey="calls" radius={[5, 5, 0, 0]} maxBarSize={18}>
              {callVolumeData.map((entry, idx) => {
                const isPeak = entry.calls === maxCalls;
                const isHigh = entry.calls > maxCalls * 0.7;
                const color = isPeak ? "#00d4ff" : isHigh ? "#7c3aed" : "#4a3070";
                return (
                  <Cell
                    key={`bar-${idx}`}
                    fill={color}
                    style={{ filter: isPeak ? "drop-shadow(0 0 8px #00d4ff)" : "none" }}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Peak info */}
        <div className="mt-4 p-4 rounded-xl flex items-center justify-between relative" style={{
          background: "var(--bg-elevated)", border: "1px solid var(--border)",
        }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3 }}>Peak Hour</div>
            <div className="font-space font-bold neon-cyan" style={{ fontSize: 22 }}>
              {peakHour?.hour}:00 hrs
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3 }}>Peak Calls</div>
            <div className="font-space font-bold neon-violet" style={{ fontSize: 22 }}>
              {peakHour?.calls}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
