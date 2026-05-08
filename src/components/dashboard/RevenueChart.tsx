"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from "recharts";
import { revenueData, callVolumeData } from "@/lib/mock-data";
import { TrendingUp, BarChart3, ArrowUpRight } from "lucide-react";

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--bg-elevated)",
      border: "1px solid var(--border)",
      borderRadius: 14,
      padding: "14px 18px",
      boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,212,255,0.1)",
    }}>
      <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8, fontWeight: 600 }}>{label} 2025</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1" style={{ fontSize: 14 }}>
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: entry.color, display: "inline-block", boxShadow: `0 0 8px ${entry.color}` }} />
          <span style={{ color: "var(--text-secondary)", fontSize: 12 }}>{entry.name === "revenue" ? "Revenue" : "Calls"}:</span>
          <span style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>
            {entry.name === "revenue" ? `$${(entry.value / 1000).toFixed(0)}K` : entry.value.toLocaleString()}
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
      borderRadius: 12, padding: "10px 16px",
      boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
    }}>
      <p style={{ fontSize: 12, color: "var(--text-muted)" }}>{label}:00 hrs</p>
      <p style={{ fontSize: 18, fontWeight: 800, color: "#7c3aed", fontFamily: "var(--font-space)" }}>
        {payload[0]?.value} <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 400 }}>calls</span>
      </p>
    </div>
  );
}

export default function RevenueChart() {
  const revenueRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo([revenueRef.current, barRef.current],
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.18, ease: "power3.out", delay: 0.4 }
      );
    });
    return () => ctx.revert();
  }, []);

  const maxCalls = Math.max(...callVolumeData.map((d) => d.calls));
  const peakHour = callVolumeData.find((d) => d.calls === maxCalls);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
      {/* Revenue Chart — 3/5 */}
      <div ref={revenueRef} className="xl:col-span-3 rounded-2xl p-6"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>

        <div className="shimmer absolute inset-0 rounded-2xl" />

        <div className="flex items-start justify-between mb-6 relative">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(0,212,255,0.12)", border: "1px solid rgba(0,212,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <TrendingUp size={17} style={{ color: "#00d4ff", filter: "drop-shadow(0 0 6px #00d4ff)" }} />
              </div>
              <h2 className="font-space font-bold" style={{ fontSize: 18, color: "var(--text-primary)" }}>Revenue Overview</h2>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Monthly revenue & call volume — FY 2024–25</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
              style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}>
              <ArrowUpRight size={14} style={{ color: "#10b981" }} />
              <span style={{ fontSize: 14, color: "#10b981", fontWeight: 800 }}>+18.7% YoY</span>
            </div>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>vs ₹2.2Cr last year</span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={revenueData} margin={{ top: 10, right: 10, bottom: 0, left: 5 }}>
            <defs>
              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#475569", fontWeight: 500 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} width={48} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="revenue" stroke="#00d4ff" strokeWidth={2.5}
              fill="url(#colorRev)" dot={false}
              activeDot={{ r: 6, fill: "#00d4ff", stroke: "#060a14", strokeWidth: 2, filter: "drop-shadow(0 0 8px #00d4ff)" }}
            />
            <Area type="monotone" dataKey="calls" stroke="#7c3aed" strokeWidth={2}
              fill="url(#colorCalls)" dot={false}
              activeDot={{ r: 5, fill: "#7c3aed", stroke: "#060a14", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex items-center gap-6 mt-5 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
          {[{ color: "#00d4ff", label: "Revenue", val: "$284.5K" }, { color: "#7c3aed", label: "Call Volume", val: "51K calls" }].map((l) => (
            <div key={l.label} className="flex items-center gap-2.5">
              <div style={{ width: 28, height: 3, borderRadius: 999, background: l.color, boxShadow: `0 0 8px ${l.color}` }} />
              <div>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{l.label} </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: l.color }}>{l.val}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bar Chart — 2/5 */}
      <div ref={barRef} className="xl:col-span-2 rounded-2xl p-6"
        style={{ background: "var(--bg-card)", border: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>

        <div className="shimmer absolute inset-0 rounded-2xl" />

        <div className="mb-6 relative">
          <div className="flex items-center gap-2.5 mb-2">
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <BarChart3 size={17} style={{ color: "#7c3aed", filter: "drop-shadow(0 0 6px #7c3aed)" }} />
            </div>
            <h2 className="font-space font-bold" style={{ fontSize: 18, color: "var(--text-primary)" }}>Call Volume</h2>
          </div>
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Hourly distribution — today</p>
        </div>

        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={callVolumeData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}h`} />
            <YAxis tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} />
            <Tooltip content={<BarTooltip />} />
            <Bar dataKey="calls" radius={[5, 5, 0, 0]} maxBarSize={20}
              fill="#7c3aed"
              label={false}
            >
              {callVolumeData.map((entry, index) => (
                <rect key={`cell-${index}`}
                  fill={entry.calls === maxCalls ? "#00d4ff" : entry.calls > 150 ? "#7c3aed" : "#7c3aed66"}
                  style={{ filter: entry.calls === maxCalls ? "drop-shadow(0 0 8px #00d4ff)" : "none" }}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Peak info card */}
        <div className="mt-5 p-4 rounded-xl flex items-center justify-between"
          style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}>
          <div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 2 }}>Peak Hour Today</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#00d4ff", fontFamily: "var(--font-space)", textShadow: "0 0 20px rgba(0,212,255,0.5)" }}>
              {peakHour?.hour}:00 hrs
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 2 }}>Calls at peak</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#a78bfa", fontFamily: "var(--font-space)" }}>
              {peakHour?.calls}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
