"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Zap, ArrowUpRight, Sparkles, TrendingUp, Phone, IndianRupee, Bot } from "lucide-react";

export default function HeroBanner() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      // Whole banner slides in
      tl.fromTo(ref.current,
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      );

      // Pill badge
      tl.fromTo(".hero-pill",
        { opacity: 0, x: -20, scale: 0.85 },
        { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: "back.out(2)" },
        "-=0.4"
      );

      // Heading words pop in
      tl.fromTo(".hero-word",
        { opacity: 0, y: 30, rotationX: -45 },
        { opacity: 1, y: 0, rotationX: 0, duration: 0.5, stagger: 0.08, ease: "power3.out" },
        "-=0.3"
      );

      // Quick stat cards slide in
      tl.fromTo(".hero-stat",
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.5)" },
        "-=0.2"
      );

      // Floating sparkle
      gsap.to(".hero-sparkle-icon", {
        y: -6, rotation: 15, duration: 2.5, yoyo: true, repeat: -1, ease: "sine.inOut",
      });

      // Glow line pulse
      gsap.to(".hero-glow-line", {
        opacity: 0.3, scaleX: 1.04, duration: 2.5, yoyo: true, repeat: -1, ease: "sine.inOut",
      });

      // Orbs floating
      gsap.to(".hero-orb-1", { x: 15, y: -10, duration: 5, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".hero-orb-2", { x: -12, y: 12, duration: 7, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1 });

    }, ref);
    return () => ctx.revert();
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const emoji = hour < 12 ? "🌅" : hour < 17 ? "☀️" : "🌙";

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  const quickStats = [
    { label: "Calls Today", value: "1,284", icon: Phone, color: "#00d4ff", change: "+12%" },
    { label: "Revenue", value: "₹7.8L", icon: IndianRupee, color: "#10b981", change: "+18%" },
    { label: "Active Agents", value: "38", icon: Bot, color: "#a78bfa", change: "+3" },
    { label: "Leads Today", value: "47", icon: TrendingUp, color: "#f59e0b", change: "+8%" },
  ];

  return (
    <div
      ref={ref}
      className="relative rounded-3xl overflow-hidden mb-6"
      style={{
        background: "linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(124,58,237,0.1) 40%, rgba(236,72,153,0.06) 100%)",
        border: "1px solid rgba(0,212,255,0.12)",
        padding: "36px 36px 32px",
      }}
    >
      {/* Animated grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        pointerEvents: "none",
      }} />

      {/* Floating orbs */}
      <div className="hero-orb-1" style={{
        position: "absolute", right: 80, top: -60,
        width: 220, height: 220, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)",
        filter: "blur(20px)", pointerEvents: "none",
      }} />
      <div className="hero-orb-2" style={{
        position: "absolute", right: -40, bottom: -40,
        width: 180, height: 180, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)",
        filter: "blur(20px)", pointerEvents: "none",
      }} />

      <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
        {/* Left Content */}
        <div className="flex-1">
          {/* Pill */}
          <div className="hero-pill inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full"
            style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.25)" }}>
            <Sparkles size={13} className="hero-sparkle-icon" style={{ color: "#00d4ff" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#00d4ff", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Maxsas AI · Admin Console v1.0
            </span>
          </div>

          {/* Greeting */}
          <div style={{ overflow: "hidden", marginBottom: 8 }}>
            <h1 className="font-space" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.1 }}>
              {`${greeting}, Anubhav ${emoji}`.split(" ").map((word, i) => (
                <span key={i} className="hero-word inline-block" style={{
                  background: i < 2 ? undefined : "linear-gradient(135deg, #00d4ff, #a78bfa)",
                  WebkitBackgroundClip: i < 2 ? undefined : "text",
                  WebkitTextFillColor: i < 2 ? "var(--text-primary)" : "transparent",
                  backgroundClip: i < 2 ? undefined : "text",
                  marginRight: 8,
                }}>
                  {word}
                </span>
              ))}
            </h1>
          </div>

          <p style={{ fontSize: 15, color: "var(--text-muted)", marginBottom: 6 }}>{today}</p>
          <p style={{ fontSize: 15, color: "var(--text-secondary)" }}>
            Your AI platform processed <strong style={{ color: "#00d4ff" }}>1,284 calls</strong> today with <strong style={{ color: "#10b981" }}>94.2% uptime</strong>.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3 mt-6">
            <button className="btn-primary" style={{ fontSize: 14, padding: "12px 24px" }}>
              <Zap size={15} />
              View Live Calls
            </button>
            <button className="btn-ghost" style={{ fontSize: 14, padding: "11px 20px" }}>
              Generate Report
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        {/* Right — Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-3 lg:min-w-[380px]">
          {quickStats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="hero-stat rounded-2xl p-4"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  backdropFilter: "blur(12px)",
                  cursor: "default",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  gsap.to(e.currentTarget, {
                    y: -4, background: "rgba(255,255,255,0.07)",
                    boxShadow: `0 12px 30px rgba(0,0,0,0.3), 0 0 0 1px ${s.color}33`,
                    duration: 0.25,
                  });
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, { y: 0, background: "rgba(255,255,255,0.04)", boxShadow: "none", duration: 0.25 });
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div style={{
                    width: 30, height: 30, borderRadius: 8,
                    background: `${s.color}18`, border: `1px solid ${s.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Icon size={14} style={{ color: s.color }} />
                  </div>
                  <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600 }}>{s.label}</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="font-space font-bold" style={{ fontSize: 26, color: s.color, textShadow: `0 0 20px ${s.color}60` }}>
                    {s.value}
                  </span>
                  <span style={{
                    fontSize: 11, fontWeight: 700, padding: "2px 7px", borderRadius: 999,
                    background: "rgba(16,185,129,0.12)", color: "#10b981", border: "1px solid rgba(16,185,129,0.25)",
                  }}>
                    {s.change}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom glow line */}
      <div className="hero-glow-line" style={{
        position: "absolute", bottom: 0, left: "5%", right: "5%",
        height: 1,
        background: "linear-gradient(90deg, transparent, #00d4ff, #7c3aed, #ec4899, transparent)",
        opacity: 0.5, transformOrigin: "center",
      }} />
    </div>
  );
}
