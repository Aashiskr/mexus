"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Building2, Phone, Users, DollarSign, MoreVertical, ExternalLink } from "lucide-react";
import { tenantsData } from "@/lib/mock-data";

function UsageBar({ used, max, color }: { used: number; max: number; color: string }) {
  const pct = Math.min((used / max) * 100, 100);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fillRef.current) return;
    gsap.fromTo(fillRef.current,
      { width: 0 },
      { width: `${pct}%`, duration: 1.5, ease: "power3.out", delay: 0.7 }
    );
  }, [pct]);

  const barColor = pct > 85
    ? "linear-gradient(90deg, #f59e0b, #ef4444)"
    : `linear-gradient(90deg, ${color}, ${color}bb)`;

  return (
    <div className="progress-bar">
      <div ref={fillRef} className="progress-bar-fill" style={{ background: barColor, width: 0 }} />
    </div>
  );
}

export default function TenantCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".tenant-card",
        { y: 50, opacity: 0, scale: 0.93 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.09, ease: "back.out(1.3)", delay: 0.3 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gsap.to(card, {
      rotateY: dx * 6, rotateX: -dy * 6, scale: 1.02, y: -5,
      duration: 0.25, ease: "power2.out", transformPerspective: 900,
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0, rotateX: 0, scale: 1, y: 0,
      duration: 0.5, ease: "elastic.out(1, 0.55)",
    });
  };

  return (
    <div ref={containerRef}>
      {/* Section header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-space font-bold" style={{ fontSize: 22, marginBottom: 6 }}>
            Tenant Overview
          </h2>
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
            {tenantsData.length} active tenants · Real-time usage data
          </p>
        </div>
        <button className="btn-ghost" style={{ fontSize: 13 }}>
          View All <ExternalLink size={13} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {tenantsData.map(tenant => {
          const pct = Math.round((tenant.calls / tenant.maxCalls) * 100);
          const statusColor = tenant.status === "active" ? "#34d399"
            : tenant.status === "trial" ? "#a78bfa" : "#f87171";

          return (
            <div
              key={tenant.id}
              id={`tenant-${tenant.id}`}
              className="tenant-card glow-border rounded-2xl relative overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                padding: "28px",
                cursor: "default",
                transformStyle: "preserve-3d",
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Glow blob */}
              <div style={{
                position: "absolute", top: -50, right: -50,
                width: 160, height: 160, borderRadius: "50%",
                background: tenant.color, opacity: 0.055, filter: "blur(30px)",
                pointerEvents: "none",
              }} />
              <div className="shimmer absolute inset-0 rounded-2xl" />

              {/* ── Header ─────────────────────────────── */}
              <div className="flex items-start justify-between relative" style={{ marginBottom: 20 }}>
                <div className="flex items-center" style={{ gap: 14 }}>
                  {/* Avatar with status dot */}
                  <div className="relative flex-shrink-0">
                    <div
                      className="flex items-center justify-center rounded-xl font-bold font-space"
                      style={{
                        width: 52, height: 52,
                        background: `${tenant.color}18`,
                        border: `2px solid ${tenant.color}35`,
                        color: tenant.color,
                        fontSize: 16,
                        boxShadow: `0 0 18px ${tenant.color}20`,
                      }}
                    >
                      {tenant.logo}
                    </div>
                    {/* Status ring */}
                    <div style={{
                      position: "absolute", bottom: -3, right: -3,
                      width: 14, height: 14, borderRadius: "50%",
                      background: statusColor,
                      border: "2.5px solid var(--bg-card)",
                      boxShadow: `0 0 8px ${statusColor}`,
                    }}>
                      {tenant.status === "active" && (
                        <div className="ping" style={{
                          position: "absolute", inset: 0, borderRadius: "50%",
                          background: statusColor,
                        }} />
                      )}
                    </div>
                  </div>

                  {/* Name + badges — proper vertical stack */}
                  <div>
                    <div
                      className="font-space font-bold"
                      style={{ fontSize: 15, color: "var(--text-primary)", marginBottom: 8, lineHeight: 1 }}
                    >
                      {tenant.name}
                    </div>
                    <div className="flex items-center flex-wrap" style={{ gap: 6 }}>
                      <span className={`badge badge-${tenant.plan}`}>{tenant.plan}</span>
                      <span style={{ fontSize: 12, color: statusColor, fontWeight: 600 }}>
                        · {tenant.status}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  style={{ color: "var(--text-muted)", padding: 6, flexShrink: 0 }}
                  onMouseEnter={e => gsap.to(e.currentTarget, { scale: 1.2, color: "var(--text-secondary)", duration: 0.2 })}
                  onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, color: "var(--text-muted)", duration: 0.2 })}
                >
                  <MoreVertical size={16} />
                </button>
              </div>

              {/* ── Metrics ─────────────────────────────── */}
              <div className="grid grid-cols-3 relative" style={{ gap: 10, marginBottom: 20 }}>
                {[
                  { icon: Phone,      label: "Calls",   value: tenant.calls >= 1000 ? `${(tenant.calls / 1000).toFixed(1)}K` : `${tenant.calls}` },
                  { icon: Users,      label: "Agents",  value: `${tenant.agents}` },
                  { icon: DollarSign, label: "Revenue", value: `$${(tenant.revenue / 1000).toFixed(0)}K` },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="rounded-xl text-center"
                    style={{
                      background: "var(--bg-elevated)",
                      border: "1px solid var(--border)",
                      padding: "14px 8px",
                    }}
                  >
                    {/* Icon */}
                    <div style={{ marginBottom: 8 }}>
                      <Icon
                        size={14}
                        style={{
                          color: tenant.color,
                          display: "inline-block",
                          filter: `drop-shadow(0 0 4px ${tenant.color})`,
                        }}
                      />
                    </div>
                    {/* Value */}
                    <div
                      className="font-space font-bold"
                      style={{ fontSize: 18, color: "var(--text-primary)", lineHeight: 1, marginBottom: 6 }}
                    >
                      {value}
                    </div>
                    {/* Label */}
                    <div style={{
                      fontSize: 10,
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                      lineHeight: 1,
                    }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Usage bar ─────────────────────────── */}
              <div className="relative" style={{ marginBottom: 16 }}>
                <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600 }}>
                    Call Usage
                  </span>
                  <span
                    className="font-space font-bold"
                    style={{
                      fontSize: 13,
                      color: pct > 85 ? "#f87171" : pct > 60 ? "#fbbf24" : tenant.color,
                    }}
                  >
                    {pct}%
                  </span>
                </div>
                <UsageBar used={tenant.calls} max={tenant.maxCalls} color={tenant.color} />
                <div className="flex justify-between" style={{ marginTop: 6 }}>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                    {tenant.calls.toLocaleString()} used
                  </span>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                    {tenant.maxCalls.toLocaleString()} limit
                  </span>
                </div>
              </div>

              {/* ── Footer ───────────────────────────── */}
              <div
                className="flex items-center justify-between relative"
                style={{ paddingTop: 14, borderTop: "1px solid var(--border)" }}
              >
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  Since {tenant.joinedDate}
                </span>
                <button
                  className="flex items-center"
                  style={{ gap: 5, fontSize: 13, color: tenant.color, fontWeight: 700 }}
                  onMouseEnter={e => gsap.to(e.currentTarget, { x: 3, duration: 0.18 })}
                  onMouseLeave={e => gsap.to(e.currentTarget, { x: 0, duration: 0.18 })}
                >
                  Manage <ExternalLink size={12} />
                </button>
              </div>

              {/* Bottom accent line */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, transparent, ${tenant.color}55, transparent)`,
              }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
