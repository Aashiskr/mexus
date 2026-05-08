"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Phone, Users, Building2, DollarSign, TrendingUp, TrendingDown } from "lucide-react";
import { statsData } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = { Phone, Users, Building2, DollarSign };

function SparkLine({ data, color }: { data: number[]; color: string }) {
  const pathRef = useRef<SVGPolylineElement>(null);
  const W = 88, H = 36;
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const step = W / (data.length - 1);
  const pts = data.map((v, i) => ({
    x: i * step,
    y: H - ((v - min) / range) * (H - 6) - 3,
  }));
  const polyline = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `0,${H} ${polyline} ${W},${H}`;
  const gradId = `sg-${color.replace("#", "")}`;

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const len = el.getTotalLength?.() ?? 200;
    gsap.fromTo(el,
      { strokeDasharray: len, strokeDashoffset: len },
      { strokeDashoffset: 0, duration: 2.0, ease: "power2.out", delay: 1.0 }
    );
  }, []);

  return (
    <svg width={W} height={H} style={{ overflow: "visible", display: "block", flexShrink: 0 }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity={0.28} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon points={areaPath} fill={`url(#${gradId})`} />
      <polyline
        ref={pathRef}
        points={polyline}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={pts[pts.length - 1].x}
        cy={pts[pts.length - 1].y}
        r={4}
        fill={color}
        style={{ filter: `drop-shadow(0 0 5px ${color})` }}
      />
    </svg>
  );
}

function Counter({ target, prefix = "", duration = 1.8 }: { target: number; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration, delay: 0.5, ease: "power2.out",
      onUpdate() {
        if (!ref.current) return;
        const v = obj.v;
        if (target >= 1_000_000) ref.current.textContent = `${prefix}${(v / 1_000_000).toFixed(1)}M`;
        else if (target >= 10_000) ref.current.textContent = `${prefix}${(v / 1_000).toFixed(0)}K`;
        else ref.current.textContent = `${prefix}${Math.round(v).toLocaleString()}`;
      },
    });
  }, [target, prefix, duration]);
  return <span ref={ref}>{prefix}0</span>;
}

export default function StatsCards() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".stat-card",
        { y: 60, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.1, ease: "back.out(1.4)", delay: 0.4 }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5" style={{ marginBottom: 24 }}>
      {statsData.map((stat, i) => {
        const Icon = iconMap[stat.icon];
        const isUp = stat.change >= 0;
        return (
          <div
            key={stat.id}
            id={`stat-${stat.id}`}
            className="stat-card glow-border rounded-2xl relative overflow-hidden"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              padding: "24px",
              cursor: "default",
            }}
            onMouseEnter={e => {
              gsap.to(e.currentTarget, { y: -6, boxShadow: `0 16px 48px rgba(0,0,0,0.45), 0 0 0 1px ${stat.color}33`, duration: 0.28 });
              gsap.to(e.currentTarget.querySelector(".si"), { scale: 1.15, rotation: 6, duration: 0.28, ease: "back.out(2)" });
            }}
            onMouseLeave={e => {
              gsap.to(e.currentTarget, { y: 0, boxShadow: "none", duration: 0.35 });
              gsap.to(e.currentTarget.querySelector(".si"), { scale: 1, rotation: 0, duration: 0.35 });
            }}
          >
            {/* Glow */}
            <div style={{
              position: "absolute", top: -30, right: -30,
              width: 130, height: 130, borderRadius: "50%",
              background: stat.color, opacity: 0.06, filter: "blur(28px)", pointerEvents: "none",
            }} />
            <div className="shimmer absolute inset-0 rounded-2xl" />

            {/* Top row: label + icon */}
            <div className="flex items-start justify-between relative" style={{ marginBottom: 12 }}>
              <p className="section-label">{stat.label}</p>
              <div className="si flex items-center justify-center rounded-xl flex-shrink-0" style={{
                width: 44, height: 44,
                background: `${stat.color}14`,
                border: `1.5px solid ${stat.color}28`,
                boxShadow: `0 0 16px ${stat.color}15`,
              }}>
                {Icon && <Icon size={20} style={{ color: stat.color, filter: `drop-shadow(0 0 5px ${stat.color})` }} />}
              </div>
            </div>

            {/* Big number */}
            <div className="font-space font-bold relative" style={{ fontSize: 36, lineHeight: 1, marginBottom: 16, color: "var(--text-primary)" }}>
              <Counter target={stat.value} prefix={stat.prefix || ""} duration={1.8 + i * 0.12} />
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "var(--border)", marginBottom: 14 }} />

            {/* Bottom: trend + sparkline */}
            <div className="flex items-end justify-between relative" style={{ gap: 12 }}>
              <div>
                <div
                  className="flex items-center"
                  style={{ gap: 5, color: isUp ? "#34d399" : "#f87171", fontSize: 13, fontWeight: 700, marginBottom: 5 }}
                >
                  {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {isUp ? "+" : ""}{stat.change}%
                </div>
                <span style={{ fontSize: 11.5, color: "var(--text-muted)" }}>vs last month</span>
              </div>
              <SparkLine data={stat.sparkline} color={stat.color} />
            </div>

            {/* Bottom accent */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
              background: `linear-gradient(90deg, transparent, ${stat.color}50, transparent)`,
            }} />
          </div>
        );
      })}
    </div>
  );
}
