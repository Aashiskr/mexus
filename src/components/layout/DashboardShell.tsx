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

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number; y: number;
      vx: number; vy: number;
      r: number; alpha: number;
      color: string;
    }[] = [];

    const colors = ["#00d4ff", "#7c3aed", "#ec4899", "#10b981"];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Pulsing alpha
        const pulse = Math.sin(frame * 0.02 + p.x * 0.01) * 0.15;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.05, p.alpha + pulse);
        ctx.fill();

        // Draw connections
        particles.forEach((p2) => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / 140) * 0.08;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        });

        ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, opacity: 0.6 }}
    />
  );
}

export default function DashboardShell({ children, title, subtitle }: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const sidebarW = collapsed ? 72 : 280;

  // Page content entrance
  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <div className="min-h-screen grid-bg" style={{ background: "var(--bg-base)", position: "relative" }}>

      {/* Particle Background */}
      <ParticleCanvas />

      {/* Large ambient orbs */}
      <div style={{
        position: "fixed", top: -300, left: -200,
        width: 700, height: 700, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 65%)",
        pointerEvents: "none", zIndex: 0,
        animation: "float 8s ease-in-out infinite",
      }} />
      <div style={{
        position: "fixed", bottom: -400, right: -200,
        width: 900, height: 900, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 65%)",
        pointerEvents: "none", zIndex: 0,
        animation: "float 10s ease-in-out infinite reverse",
      }} />
      <div style={{
        position: "fixed", top: "40%", right: "30%",
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(236,72,153,0.04) 0%, transparent 65%)",
        pointerEvents: "none", zIndex: 0,
        animation: "float 12s ease-in-out infinite 2s",
      }} />

      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      <div
        ref={contentRef}
        style={{
          marginLeft: sidebarW,
          transition: "margin-left 0.5s cubic-bezier(0.87,0,0.13,1)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <TopBar sidebarCollapsed={collapsed} title={title} subtitle={subtitle} />

        <main style={{ paddingTop: 72, minHeight: "100vh" }}>
          <div style={{ padding: "32px 32px 56px" }}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
