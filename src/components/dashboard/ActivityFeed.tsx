"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { activityData } from "@/lib/mock-data";
import { Phone, Users, Building2, Cpu, Activity, ArrowRight, Zap } from "lucide-react";

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  call: { icon: Phone, color: "#00d4ff", bg: "rgba(0,212,255,0.1)", label: "Call" },
  lead: { icon: Users, color: "#a78bfa", bg: "rgba(167,139,250,0.1)", label: "Lead" },
  tenant: { icon: Building2, color: "#10b981", bg: "rgba(16,185,129,0.1)", label: "Tenant" },
  system: { icon: Cpu, color: "#f59e0b", bg: "rgba(245,158,11,0.1)", label: "System" },
};

export default function ActivityFeed() {
  const feedRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState(activityData);
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(feedRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.5 }
      );
      gsap.fromTo(".activity-item",
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out", delay: 0.7 }
      );
    });
    return () => ctx.revert();
  }, []);

  // Live event simulation
  useEffect(() => {
    const messages = [
      { type: "call", message: "New inbound call: FinEdge Solutions agent active" },
      { type: "lead", message: "Lead Deepak Malhotra qualified — ₹3.2L opportunity" },
      { type: "tenant", message: "RetailPulse upgraded to Enterprise plan" },
      { type: "system", message: "AI model updated — accuracy improved by 2.3%" },
      { type: "call", message: "TechCorp call burst: 48 concurrent calls" },
    ];
    let idx = 0;
    const interval = setInterval(() => {
      const msg = messages[idx % messages.length];
      const newItem = { id: `live-${Date.now()}`, ...msg, time: "Just now" } as typeof activityData[0];
      setItems((prev) => [newItem, ...prev.slice(0, 9)]);
      setNewCount((n) => n + 1);
      idx++;
      setTimeout(() => {
        const first = document.querySelector(".activity-item:first-child");
        if (first) {
          gsap.fromTo(first,
            { x: 40, opacity: 0, background: "rgba(0,212,255,0.1)" },
            { x: 0, opacity: 1, background: "transparent", duration: 0.6, ease: "power3.out" }
          );
        }
      }, 30);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={feedRef} className="rounded-2xl overflow-hidden"
      style={{ background: "var(--bg-card)", border: "1px solid var(--border)", height: "100%" }}>

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5"
        style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(0,212,255,0.12)", border: "1px solid rgba(0,212,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Activity size={17} style={{ color: "#00d4ff", filter: "drop-shadow(0 0 6px #00d4ff)" }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-space font-bold" style={{ fontSize: 17 }}>Live Activity</h2>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)" }}>
                <div className="relative">
                  <div className="pulse-dot rounded-full" style={{ width: 7, height: 7, background: "#10b981" }} />
                  <div className="ping rounded-full" style={{ position: "absolute", inset: 0, background: "#10b981" }} />
                </div>
                <span style={{ fontSize: 11, color: "#10b981", fontWeight: 700 }}>LIVE</span>
              </div>
            </div>
            <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>
              {newCount > 0 ? `+${newCount} new events` : "Real-time platform events"}
            </p>
          </div>
        </div>
        <button className="flex items-center gap-1.5"
          style={{ fontSize: 13, color: "var(--accent-cyan)", fontWeight: 600 }}
          onMouseEnter={(e) => gsap.to(e.currentTarget, { x: 3, duration: 0.2 })}
          onMouseLeave={(e) => gsap.to(e.currentTarget, { x: 0, duration: 0.2 })}>
          View All <ArrowRight size={13} />
        </button>
      </div>

      {/* Feed */}
      <div style={{ overflowY: "auto", maxHeight: 420 }}>
        {items.map((item, i) => {
          const config = typeConfig[item.type] || typeConfig.system;
          const Icon = config.icon;
          return (
            <div
              key={item.id}
              className="activity-item flex items-start gap-4 px-6 py-4"
              style={{
                borderBottom: i < items.length - 1 ? "1px solid var(--border-subtle)" : "none",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.03)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              {/* Icon */}
              <div className="flex-shrink-0 flex items-center justify-center rounded-xl"
                style={{ width: 38, height: 38, background: config.bg, border: `1px solid ${config.color}25`, marginTop: 2 }}>
                <Icon size={15} style={{ color: config.color, filter: `drop-shadow(0 0 4px ${config.color})` }} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: 13.5, color: "var(--text-primary)", lineHeight: 1.5 }}>{item.message}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span style={{ fontSize: 10, color: config.color, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", padding: "1px 6px", borderRadius: 999, background: config.bg, border: `1px solid ${config.color}20` }}>
                    {config.label}
                  </span>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>·</span>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{item.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
