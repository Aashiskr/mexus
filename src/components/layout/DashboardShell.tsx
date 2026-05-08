"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";

interface DashboardShellProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

// ── Floating Particle Canvas ─────────────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    type Particle = { x: number; y: number; vx: number; vy: number; r: number; alpha: number; color: string; };
    const colors = ["#00d4ff", "#7c3aed", "#ec4899", "#10b981"];
    const particles: Particle[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.3,
      alpha: Math.random() * 0.45 + 0.08,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let frame = 0;
    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const pulse = Math.sin(frame * 0.018 + p.x * 0.008) * 0.12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.04, p.alpha + pulse);
        ctx.fill();

        for (const p2 of particles) {
          const dx = p.x - p2.x, dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / 130) * 0.07;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, opacity: 0.55 }}
    />
  );
}

export default function DashboardShell({ children, title, subtitle }: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const sidebarW = collapsed ? 72 : 260;

  useEffect(() => {
    if (!mainRef.current) return;
    gsap.fromTo(mainRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  return (
    <div
      className="grid-bg"
      style={{ background: "var(--bg-base)", minHeight: "100vh", position: "relative" }}
    >
      {/* Particle background */}
      <ParticleCanvas />

      {/* Ambient orbs */}
      <div style={{
        position: "fixed", top: -250, left: -150, width: 650, height: 650,
        borderRadius: "50%", pointerEvents: "none", zIndex: 0,
        background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 65%)",
        animation: "float 10s ease-in-out infinite",
      }} />
      <div style={{
        position: "fixed", bottom: -350, right: -150, width: 800, height: 800,
        borderRadius: "50%", pointerEvents: "none", zIndex: 0,
        background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 65%)",
        animation: "float 13s ease-in-out infinite reverse",
      }} />

      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />

      <div
        style={{
          marginLeft: sidebarW,
          transition: "margin-left 0.45s cubic-bezier(0.87,0,0.13,1)",
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <TopBar sidebarCollapsed={collapsed} title={title} subtitle={subtitle} />

        {/* Page content — paddingTop = topbar height */}
        <main
          ref={mainRef}
          style={{
            paddingTop: "var(--topbar-height, 68px)",
            flex: 1,
          }}
        >
          <div style={{ padding: "28px 28px 48px" }}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
