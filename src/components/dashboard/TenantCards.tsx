"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Building2, Phone, Users, DollarSign, MoreVertical, ExternalLink, Zap } from "lucide-react";
import { tenantsData } from "@/lib/mock-data";

function UsageBar({ used, max, color }: { used: number; max: number; color: string }) {
  const pct = Math.min((used / max) * 100, 100);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current) return;
    gsap.fromTo(barRef.current,
      { width: 0 },
      { width: `${pct}%`, duration: 1.6, ease: "power3.out", delay: 0.8 }
    );
  }, [pct]);

  const barColor = pct > 85
    ? "linear-gradient(90deg, #f59e0b, #ef4444)"
    : `linear-gradient(90deg, ${color}, ${color}cc)`;

  return (
    <div className="progress-bar">
      <div ref={barRef} className="progress-bar-fill" style={{ background: barColor, width: 0 }} />
    </div>
  );
}

export default function TenantCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".tenant-card",
        { y: 70, opacity: 0, scale: 0.88 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 0.75,
          stagger: { amount: 0.55 },
          ease: "back.out(1.3)",
          delay: 0.3,
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    gsap.to(card, {
      rotateY: dx * 8,
      rotateX: -dy * 8,
      scale: 1.03,
      y: -8,
      duration: 0.3,
      ease: "power2.out",
      transformPerspective: 900,
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0, rotateX: 0, scale: 1, y: 0,
      duration: 0.5, ease: "elastic.out(1, 0.5)",
    });
  };

  return (
    <div ref={containerRef}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-space font-bold" style={{ fontSize: 22, color: "var(--text-primary)" }}>
            Tenant Overview
          </h2>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 3 }}>
            {tenantsData.length} tenants across all plans · Real-time usage data
          </p>
        </div>
        <button className="btn-ghost" style={{ fontSize: 13 }}>
          View All <ExternalLink size={13} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {tenantsData.map((tenant) => {
          const pct = Math.round((tenant.calls / tenant.maxCalls) * 100);
          return (
            <div
              key={tenant.id}
              id={`tenant-card-${tenant.id}`}
              className="tenant-card glow-border rounded-2xl relative overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                padding: "24px",
                cursor: "default",
                transformStyle: "preserve-3d",
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Radial accent */}
              <div style={{
                position: "absolute", top: -40, right: -40,
                width: 160, height: 160, borderRadius: "50%",
                background: tenant.color, opacity: 0.06, filter: "blur(30px)",
                pointerEvents: "none",
              }} />

              {/* Shimmer */}
              <div className="shimmer absolute inset-0 rounded-2xl" />

              {/* Header */}
              <div className="flex items-start justify-between mb-5 relative">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="flex items-center justify-center rounded-2xl font-bold" style={{
                      width: 52, height: 52,
                      background: `${tenant.color}18`,
                      border: `2px solid ${tenant.color}30`,
                      color: tenant.color,
                      fontSize: 16, fontFamily: "var(--font-space)",
                      boxShadow: `0 0 20px ${tenant.color}20`,
                    }}>
                      {tenant.logo}
                    </div>
                    {/* Status ring */}
                    <div style={{
                      position: "absolute", bottom: -2, right: -2,
                      width: 14, height: 14, borderRadius: "50%",
                      background: tenant.status === "active" ? "#10b981" : tenant.status === "trial" ? "#a78bfa" : "#ef4444",
                      border: "2px solid var(--bg-card)",
                      boxShadow: `0 0 8px ${tenant.status === "active" ? "#10b981" : tenant.status === "trial" ? "#a78bfa" : "#ef4444"}`,
                    }}>
                      {tenant.status === "active" && (
                        <div className="ping" style={{
                          position: "absolute", inset: 0, borderRadius: "50%",
                          background: "#10b981",
                        }} />
                      )}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, color: "var(--text-primary)", fontFamily: "var(--font-space)" }}>
                      {tenant.name}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`badge badge-${tenant.plan}`}>{tenant.plan}</span>
                      <span style={{
                        fontSize: 11, color: tenant.status === "active" ? "#10b981" : tenant.status === "trial" ? "#a78bfa" : "#ef4444",
                        fontWeight: 600,
                      }}>
                        · {tenant.status}
                      </span>
                    </div>
                  </div>
                </div>
                <button style={{ color: "var(--text-muted)", padding: 4 }}
                  onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.2, color: "var(--text-secondary)", duration: 0.2 })}
                  onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, color: "var(--text-muted)", duration: 0.2 })}>
                  <MoreVertical size={16} />
                </button>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-5 relative">
                {[
                  { icon: Phone, label: "Calls", value: tenant.calls.toLocaleString() },
                  { icon: Users, label: "Agents", value: tenant.agents.toString() },
                  { icon: DollarSign, label: "Revenue", value: `$${(tenant.revenue / 1000).toFixed(1)}K` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="rounded-xl p-3 text-center" style={{
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border)",
                  }}>
                    <Icon size={14} style={{ color: tenant.color, margin: "0 auto 6px", filter: `drop-shadow(0 0 4px ${tenant.color})` }} />
                    <div style={{ fontSize: 18, fontWeight: 800, color: "var(--text-primary)", fontFamily: "var(--font-space)", lineHeight: 1 }}>
                      {value}
                    </div>
                    <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Usage Bar */}
              <div className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600 }}>Call Usage</span>
                  <span style={{
                    fontSize: 13, fontWeight: 800,
                    color: pct > 85 ? "#ef4444" : pct > 60 ? "#f59e0b" : tenant.color,
                    fontFamily: "var(--font-space)",
                  }}>
                    {pct}%
                  </span>
                </div>
                <UsageBar used={tenant.calls} max={tenant.maxCalls} color={tenant.color} />
                <div className="flex justify-between mt-1.5">
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{tenant.calls.toLocaleString()} used</span>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{tenant.maxCalls.toLocaleString()} limit</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-4 pt-4 relative" style={{ borderTop: "1px solid var(--border)" }}>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Customer since {tenant.joinedDate}</span>
                <button style={{ color: tenant.color, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}
                  onMouseEnter={(e) => gsap.to(e.currentTarget, { x: 3, duration: 0.2 })}
                  onMouseLeave={(e) => gsap.to(e.currentTarget, { x: 0, duration: 0.2 })}>
                  Manage <ExternalLink size={11} />
                </button>
              </div>

              {/* Color accent line */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, transparent, ${tenant.color}70, transparent)`,
              }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
