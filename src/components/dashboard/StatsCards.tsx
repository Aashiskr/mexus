"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Phone, Users, Building2, DollarSign, TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";
import { statsData } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = { Phone, Users, Building2, DollarSign };

// ── Animated Sparkline ────────────────────────────────────────────────────────
function SparkLine({ data, color }: { data: number[]; color: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const W = 100, H = 44;
  const step = W / (data.length - 1);

  const points = data.map((v, i) => ({
    x: i * step,
    y: H - ((v - min) / range) * (H - 4) - 2,
  }));
  const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");
  const area = `0,${H} ${polyline} ${W},${H}`;

  useEffect(() => {
    if (!svgRef.current) return;
    const line = svgRef.current.querySelector("polyline");
    if (!line) return;
    const length = (line as SVGPolylineElement).getTotalLength?.() || 200;
    gsap.fromTo(line,
      { strokeDasharray: length, strokeDashoffset: length },
      { strokeDashoffset: 0, duration: 2, ease: "power2.out", delay: 1.2 }
    );
  }, []);

  const gradId = `grad-${color.replace("#", "")}`;
  return (
    <svg ref={svgRef} width={W} height={H} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${gradId})`} />
      <polyline points={polyline} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {/* End dot */}
      <circle
        cx={points[points.length - 1].x}
        cy={points[points.length - 1].y}
        r={4}
        fill={color}
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </svg>
  );
}

// ── Animated Number Counter ───────────────────────────────────────────────────
function AnimatedCounter({ target, prefix = "", duration = 2 }: { target: number; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration,
      ease: "power2.out",
      delay: 0.6,
      onUpdate: () => {
        if (!ref.current) return;
        if (target >= 1000000) {
          ref.current.textContent = `${prefix}${(obj.val / 1000000).toFixed(1)}M`;
        } else if (target >= 100000) {
          ref.current.textContent = `${prefix}${(obj.val / 1000).toFixed(0)}K`;
        } else if (target >= 1000) {
          ref.current.textContent = `${prefix}${Math.round(obj.val).toLocaleString()}`;
        } else {
          ref.current.textContent = `${prefix}${Math.round(obj.val)}`;
        }
      },
    });
  }, [target, prefix, duration]);

  return <span ref={ref}>{prefix}0</span>;
}

export default function StatsCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cards fly in with dramatic effect
      gsap.fromTo(".stat-card",
        { y: 80, opacity: 0, scale: 0.85, rotationX: 15 },
        {
          y: 0, opacity: 1, scale: 1, rotationX: 0,
          duration: 0.8,
          stagger: { amount: 0.4, ease: "power2.inOut" },
          ease: "back.out(1.5)",
          delay: 0.5,
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {statsData.map((stat, i) => {
        const Icon = iconMap[stat.icon];
        const isPositive = stat.change >= 0;

        return (
          <div
            key={stat.id}
            id={`stat-card-${stat.id}`}
            className="stat-card glow-border rounded-2xl overflow-hidden"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              padding: "28px",
              cursor: "default",
              position: "relative",
              transformStyle: "preserve-3d",
            }}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, {
                y: -8,
                boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px ${stat.color}44, 0 0 40px ${stat.color}22`,
                duration: 0.35,
                ease: "power2.out",
              });
              gsap.to(e.currentTarget.querySelector(".stat-icon-wrap"), {
                scale: 1.12, rotation: 8, y: -3, duration: 0.35, ease: "back.out(2)",
              });
              gsap.to(e.currentTarget.querySelector(".stat-bg-glow"), {
                opacity: 0.12, scale: 1.2, duration: 0.4,
              });
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, { y: 0, boxShadow: "none", duration: 0.4 });
              gsap.to(e.currentTarget.querySelector(".stat-icon-wrap"), {
                scale: 1, rotation: 0, y: 0, duration: 0.4,
              });
              gsap.to(e.currentTarget.querySelector(".stat-bg-glow"), {
                opacity: 0.06, scale: 1, duration: 0.4,
              });
            }}
          >
            {/* Background radial glow */}
            <div className="stat-bg-glow" style={{
              position: "absolute", top: -40, right: -40,
              width: 160, height: 160, borderRadius: "50%",
              background: stat.color, opacity: 0.06, filter: "blur(30px)",
              transition: "opacity 0.4s, transform 0.4s",
            }} />

            {/* Shimmer overlay */}
            <div className="shimmer absolute inset-0 rounded-2xl" />

            {/* Top Row */}
            <div className="flex items-start justify-between mb-6 relative">
              <div>
                <p style={{
                  fontSize: 12, fontWeight: 700, letterSpacing: "0.08em",
                  textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 10,
                }}>
                  {stat.label}
                </p>
                <div className="font-space font-bold" style={{ fontSize: 40, color: "var(--text-primary)", lineHeight: 1 }}>
                  <AnimatedCounter target={stat.value} prefix={stat.prefix || ""} duration={2 + i * 0.15} />
                </div>
              </div>
              <div className="stat-icon-wrap flex items-center justify-center rounded-2xl" style={{
                width: 56, height: 56,
                background: `${stat.color}16`,
                border: `1.5px solid ${stat.color}30`,
                boxShadow: `0 0 20px ${stat.color}20`,
              }}>
                {Icon && <Icon size={24} style={{ color: stat.color, filter: `drop-shadow(0 0 8px ${stat.color})` }} />}
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "var(--border)", marginBottom: 16 }} />

            {/* Bottom Row */}
            <div className="flex items-end justify-between relative">
              <div>
                <div className="flex items-center gap-2 mb-1" style={{
                  color: isPositive ? "#10b981" : "#ef4444",
                  fontSize: 14, fontWeight: 700,
                }}>
                  {isPositive ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
                  <span>{isPositive ? "+" : ""}{stat.change}%</span>
                </div>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>vs last month</span>
              </div>
              <SparkLine data={stat.sparkline} color={stat.color} />
            </div>

            {/* Bottom accent line */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
              background: `linear-gradient(90deg, transparent, ${stat.color}60, transparent)`,
              opacity: 0.7,
            }} />
          </div>
        );
      })}
    </div>
  );
}
