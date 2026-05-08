"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Search, Bell, ChevronDown, RefreshCw, Plus, Cpu, AlertTriangle, CheckCircle2 } from "lucide-react";

interface TopBarProps {
  sidebarCollapsed: boolean;
  title: string;
  subtitle?: string;
}

export default function TopBar({ sidebarCollapsed, title, subtitle }: TopBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [notifications, setNotifications] = useState(4);
  const [showNotif, setShowNotif] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }));
      setDate(now.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" }));
    };
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(barRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "expo.out", delay: 0.3 }
      );
      // Animate the bottom gradient line
      gsap.fromTo(".topbar-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: "power2.out", delay: 0.9 }
      );
    });
    return () => ctx.revert();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    gsap.to(".refresh-icon", { rotation: 360, duration: 0.7, ease: "power2.inOut" });
    setTimeout(() => {
      setRefreshing(false);
      gsap.set(".refresh-icon", { rotation: 0 });
    }, 800);
  };

  const sidebarW = sidebarCollapsed ? 72 : 280;

  const notifItems = [
    { msg: "TechCorp hit 84% call capacity", time: "2m ago", type: "warn", icon: AlertTriangle },
    { msg: "New enterprise lead: Karan Malhotra — ₹2.5L", time: "8m ago", type: "success", icon: CheckCircle2 },
    { msg: "EduNext trial started — 14 days remaining", time: "1h ago", type: "info", icon: Cpu },
    { msg: "System latency reduced by 18%", time: "3h ago", type: "success", icon: CheckCircle2 },
  ];

  return (
    <>
      <div
        ref={barRef}
        id="topbar"
        className="fixed top-0 right-0 z-40 glass flex items-center"
        style={{
          left: sidebarW,
          height: 72,
          borderBottom: "1px solid var(--border)",
          padding: "0 28px",
          transition: "left 0.5s cubic-bezier(0.87,0,0.13,1)",
          gap: 16,
        }}
      >
        {/* Animated bottom line */}
        <div className="topbar-line" style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.4), rgba(124,58,237,0.4), transparent)",
          transformOrigin: "left",
        }} />

        {/* Page Title */}
        <div className="flex-1 min-w-0">
          <h1 className="font-space font-bold truncate" style={{ fontSize: 22, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
            {title}
          </h1>
          {subtitle && (
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 1 }}>{subtitle}</p>
          )}
        </div>

        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
          <input id="topbar-search" className="search-input" placeholder="Search calls, tenants..." type="text" />
        </div>

        {/* Status */}
        <div
          className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full"
          style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", position: "relative" }}
        >
          <div className="relative">
            <div className="pulse-dot rounded-full" style={{ width: 8, height: 8, background: "#10b981", position: "relative", zIndex: 1 }} />
            <div className="ping rounded-full" style={{ width: 8, height: 8, background: "#10b981", position: "absolute", top: 0, left: 0 }} />
          </div>
          <span style={{ fontSize: 12, color: "#10b981", fontWeight: 700 }}>All Systems Operational</span>
        </div>

        {/* Live Clock */}
        <div className="hidden lg:flex flex-col items-end" style={{ minWidth: 80 }}>
          <div className="font-space font-bold" style={{ fontSize: 15, color: "var(--text-primary)", letterSpacing: "0.02em" }}>{time}</div>
          <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{date}</div>
        </div>

        {/* Refresh */}
        <button id="topbar-refresh" className="btn-ghost" style={{ padding: "9px 10px" }} onClick={handleRefresh}>
          <RefreshCw size={16} className="refresh-icon" style={{ color: refreshing ? "var(--accent-cyan)" : "inherit", transition: "color 0.2s" }} />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            id="topbar-notifications"
            className="btn-ghost relative"
            style={{ padding: "9px 10px" }}
            onClick={() => { setShowNotif((s) => !s); }}
          >
            <Bell size={17} />
            {notifications > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center rounded-full text-white"
                style={{ width: 18, height: 18, fontSize: 10, fontWeight: 700, background: "var(--accent-rose)", boxShadow: "0 0 10px rgba(244,63,94,0.7)" }}>
                {notifications}
              </span>
            )}
          </button>

          {showNotif && (
            <div
              className="absolute right-0 glass rounded-2xl overflow-hidden"
              style={{ top: "calc(100% + 12px)", width: 360, border: "1px solid var(--border)", boxShadow: "0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,212,255,0.1)" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
                <span className="font-space font-bold" style={{ fontSize: 15 }}>Notifications</span>
                <button style={{ fontSize: 12, color: "var(--accent-cyan)", fontWeight: 600 }} onClick={() => { setNotifications(0); setShowNotif(false); }}>
                  Mark all read
                </button>
              </div>
              {notifItems.map((n, i) => {
                const Icon = n.icon;
                return (
                  <div key={i} className="flex items-start gap-3 px-5 py-4 cursor-pointer"
                    style={{ borderBottom: i < notifItems.length - 1 ? "1px solid var(--border-subtle)" : "none", transition: "background 0.2s" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.04)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                  >
                    <div style={{
                      width: 34, height: 34, borderRadius: 10, flexShrink: 0, marginTop: 2,
                      background: n.type === "warn" ? "rgba(245,158,11,0.12)" : n.type === "success" ? "rgba(16,185,129,0.12)" : "rgba(0,212,255,0.12)",
                      border: `1px solid ${n.type === "warn" ? "rgba(245,158,11,0.25)" : n.type === "success" ? "rgba(16,185,129,0.25)" : "rgba(0,212,255,0.25)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Icon size={14} style={{ color: n.type === "warn" ? "#f59e0b" : n.type === "success" ? "#10b981" : "#00d4ff" }} />
                    </div>
                    <div>
                      <p style={{ fontSize: 13, color: "var(--text-primary)", lineHeight: 1.5 }}>{n.msg}</p>
                      <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>{n.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Add Button */}
        <button id="topbar-add" className="btn-primary">
          <Plus size={15} />
          <span className="hidden sm:inline">New</span>
        </button>

        {/* Avatar */}
        <div
          className="flex items-center gap-3 rounded-xl cursor-pointer"
          style={{ padding: "8px 12px", border: "1px solid var(--border)", background: "var(--bg-elevated)", transition: "all 0.25s" }}
          onMouseEnter={(e) => gsap.to(e.currentTarget, { borderColor: "rgba(0,212,255,0.4)", background: "var(--bg-hover)", duration: 0.2 })}
          onMouseLeave={(e) => gsap.to(e.currentTarget, { borderColor: "var(--border)", background: "var(--bg-elevated)", duration: 0.2 })}
        >
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "linear-gradient(135deg, #7c3aed, #ec4899)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0,
            boxShadow: "0 0 12px rgba(124,58,237,0.5)",
          }}>
            AN
          </div>
          <div className="hidden sm:block">
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>Anubhav</div>
            <div style={{ fontSize: 10, color: "var(--text-muted)" }}>Founder · Admin</div>
          </div>
          <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
        </div>
      </div>
    </>
  );
}
