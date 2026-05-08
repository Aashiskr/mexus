"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import {
  LayoutDashboard,
  Phone,
  Users,
  Building2,
  BarChart3,
  Settings,
  Bell,
  ChevronLeft,
  Zap,
  LogOut,
  HelpCircle,
  Sparkles,
  Activity,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard", badge: null },
  { id: "calls", label: "Calls & Leads", icon: Phone, href: "/dashboard/calls", badge: "8" },
  { id: "tenants", label: "Tenants", icon: Building2, href: "/dashboard/tenants", badge: null },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "/dashboard/analytics", badge: null },
  { id: "agents", label: "AI Agents", icon: Sparkles, href: "/dashboard/agents", badge: "5" },
  { id: "users", label: "Users", icon: Users, href: "/dashboard/users", badge: null },
];

const bottomItems = [
  { id: "notifications", label: "Notifications", icon: Bell, href: "/dashboard/notifications", badge: 4 },
  { id: "settings", label: "Settings", icon: Settings, href: "/dashboard/settings" },
  { id: "help", label: "Help", icon: HelpCircle, href: "/dashboard/help" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Entrance animation
  useEffect(() => {
    if (!mounted) return;
    const ctx = gsap.context(() => {
      // Sidebar slides in
      gsap.fromTo(sidebarRef.current,
        { x: -300, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9, ease: "expo.out", delay: 0.1 }
      );

      // Logo entrance
      gsap.fromTo(".sidebar-logo",
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 0.7, ease: "back.out(2)", delay: 0.6 }
      );

      // Nav items cascade
      gsap.fromTo(".nav-item",
        { x: -60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out", delay: 0.7 }
      );

      // Logo pulsing glow
      gsap.to(".logo-inner", {
        boxShadow: "0 0 50px rgba(0,212,255,0.8), 0 0 80px rgba(124,58,237,0.4)",
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      // Rotating ring around logo
      gsap.to(".logo-ring", {
        rotation: 360,
        duration: 8,
        repeat: -1,
        ease: "none",
      });

    }, sidebarRef);
    return () => ctx.revert();
  }, [mounted]);

  // Collapse animation
  useEffect(() => {
    if (!mounted || !sidebarRef.current) return;

    gsap.to(sidebarRef.current, {
      width: collapsed ? 72 : 280,
      duration: 0.5,
      ease: "expo.inOut",
    });

    labelsRef.current.forEach((el) => {
      if (!el) return;
      if (collapsed) {
        gsap.to(el, { opacity: 0, x: -15, duration: 0.2, ease: "power2.in" });
      } else {
        gsap.to(el, { opacity: 1, x: 0, duration: 0.4, delay: 0.25, ease: "power3.out" });
      }
    });
  }, [collapsed, mounted]);

  return (
    <div
      ref={sidebarRef}
      className="fixed left-0 top-0 h-screen z-50 flex flex-col glass"
      style={{
        width: 280,
        borderRight: "1px solid var(--border)",
        overflow: "hidden",
      }}
    >
      {/* Top glow line */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: 1,
        background: "linear-gradient(90deg, transparent, #00d4ff, #7c3aed, transparent)",
        opacity: 0.6,
      }} />

      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-6 flex-shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          {/* Animated logo icon */}
          <div className="relative flex-shrink-0" style={{ width: 44, height: 44 }}>
            {/* Rotating ring */}
            <div className="logo-ring absolute inset-0 rounded-xl" style={{
              background: "conic-gradient(from 0deg, transparent 60%, #00d4ff, #7c3aed, transparent 60%)",
              padding: 2,
              borderRadius: 12,
            }}>
              <div style={{ background: "var(--bg-base)", borderRadius: 10, width: "100%", height: "100%" }} />
            </div>
            {/* Inner icon */}
            <div className="sidebar-logo logo-inner absolute inset-0.5 flex items-center justify-center rounded-xl" style={{
              background: "linear-gradient(135deg, #00d4ff, #7c3aed)",
              boxShadow: "0 0 20px rgba(0,212,255,0.5)",
            }}>
              <Zap size={20} color="#fff" strokeWidth={2.5} />
            </div>
          </div>
          <div ref={(el) => { labelsRef.current[0] = el; }} className="min-w-0">
            <div className="font-space font-bold" style={{ fontSize: 18, lineHeight: 1.1 }}>
              <span style={{
                background: "linear-gradient(135deg, #00d4ff, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>Maxsas</span>
              <span style={{ color: "var(--text-primary)", marginLeft: 4 }}>AI</span>
            </div>
            <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: 2 }}>
              Admin Console
            </div>
          </div>
        </div>

        <button
          onClick={onToggle}
          className="flex-shrink-0 flex items-center justify-center rounded-lg transition-all duration-200"
          style={{ width: 30, height: 30, background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-muted)" }}
          onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.15, background: "var(--bg-hover)", duration: 0.2 })}
          onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, background: "var(--bg-elevated)", duration: 0.2 })}
        >
          <ChevronLeft size={14} style={{
            transition: "transform 0.5s cubic-bezier(0.87,0,0.13,1)",
            transform: collapsed ? "rotate(180deg)" : "rotate(0deg)",
          }} />
        </button>
      </div>

      {/* Section label */}
      {!collapsed && (
        <div className="px-5 mb-2">
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)" }}>
            Navigation
          </span>
        </div>
      )}

      {/* Main Nav */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto overflow-x-hidden">
        {navItems.map((item, i) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              id={`nav-${item.id}`}
              className={`nav-item ${isActive ? "active" : ""}`}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="relative flex-shrink-0">
                <Icon
                  size={19}
                  style={{
                    color: isActive ? "var(--accent-cyan)" : hovered === item.id ? "var(--text-primary)" : "var(--text-muted)",
                    transition: "color 0.2s",
                    filter: isActive ? "drop-shadow(0 0 6px #00d4ff)" : "none",
                  }}
                />
                {/* Item dot indicator */}
                {item.badge && !collapsed && (
                  <span style={{
                    position: "absolute", top: -4, right: -6,
                    minWidth: 16, height: 16,
                    borderRadius: 999,
                    background: item.id === "agents" ? "var(--accent-violet)" : "var(--accent-rose)",
                    color: "#fff", fontSize: 9, fontWeight: 700,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: "0 3px",
                    boxShadow: `0 0 8px ${item.id === "agents" ? "rgba(124,58,237,0.6)" : "rgba(244,63,94,0.6)"}`,
                  }}>
                    {item.badge}
                  </span>
                )}
              </div>
              <span
                ref={(el) => { labelsRef.current[i + 1] = el; }}
                style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", fontSize: 14, color: isActive ? "var(--accent-cyan)" : "inherit" }}
              >
                {item.label}
              </span>
              {isActive && !collapsed && (
                <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-cyan)", boxShadow: "0 0 10px var(--accent-cyan)" }} />
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Divider */}
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, var(--border), transparent)", margin: "8px 16px" }} />

      {/* Bottom Nav */}
      <div className="px-3 pb-3 space-y-1">
        {bottomItems.map((item, i) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              id={`nav-bottom-${item.id}`}
              className={`nav-item ${isActive ? "active" : ""}`}
            >
              <div className="relative flex-shrink-0">
                <Icon size={19} style={{ color: "var(--text-muted)" }} />
                {"badge" in item && item.badge && (
                  <span className="absolute -top-1 -right-1 flex items-center justify-center rounded-full bg-red-500 text-white"
                    style={{ width: 14, height: 14, fontSize: 8, fontWeight: 700, boxShadow: "0 0 8px rgba(244,63,94,0.6)" }}>
                    {item.badge}
                  </span>
                )}
              </div>
              <span
                ref={(el) => { labelsRef.current[navItems.length + 1 + i] = el; }}
                style={{ flex: 1, fontSize: 14 }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, var(--border), transparent)", margin: "0 16px" }} />

      {/* User Profile */}
      <div style={{ padding: "16px" }}>
        <div
          className="flex items-center gap-3 rounded-xl p-3 cursor-pointer"
          style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", transition: "all 0.2s" }}
          onMouseEnter={(e) => gsap.to(e.currentTarget, { background: "var(--bg-hover)", duration: 0.2 })}
          onMouseLeave={(e) => gsap.to(e.currentTarget, { background: "var(--bg-elevated)", duration: 0.2 })}
        >
          {/* Avatar with glow */}
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "linear-gradient(135deg, #7c3aed, #ec4899)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0,
            boxShadow: "0 0 15px rgba(124,58,237,0.5)",
          }}>
            AN
          </div>
          <div
            ref={(el) => { labelsRef.current[navItems.length + bottomItems.length + 1] = el; }}
            className="min-w-0 flex-1"
          >
            <div className="truncate" style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>Anubhav</div>
            <div style={{ fontSize: 11, color: "var(--accent-cyan)", fontWeight: 600 }}>Founder · Admin</div>
          </div>
          <button
            style={{ color: "var(--text-muted)", flexShrink: 0 }}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { color: "#ef4444", scale: 1.2, rotation: 10, duration: 0.2 })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { color: "var(--text-muted)", scale: 1, rotation: 0, duration: 0.2 })}
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* Version tag */}
      <div ref={(el) => { labelsRef.current[navItems.length + bottomItems.length + 2] = el; }}
        style={{ textAlign: "center", padding: "0 0 12px", fontSize: 10, color: "var(--text-muted)" }}>
        v1.0.0 · Maxsas AI Platform
      </div>
    </div>
  );
}
