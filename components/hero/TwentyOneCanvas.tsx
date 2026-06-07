"use client";

import { useRef, useEffect } from "react";

const W = 540;
const H = 460;
const PARTICLE_COUNT = 60;
const CONNECT_DIST = 75;

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
};

type Blob = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  r: number;
  g: number;
  b: number;
  strength: number;
};

export default function TwentyOneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // ── Particles ─────────────────────────────────────────────────────────
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.3 + 0.4,
      alpha: Math.random() * 0.55 + 0.2,
    }));

    // ── Blobs ──────────────────────────────────────────────────────────────
    const blobs: Blob[] = [
      // warm amber
      { x: W * 0.38, y: H * 0.42, vx: 0.22, vy: 0.16, radius: 165, r: 210, g: 118, b: 38, strength: 0.38 },
      // cool indigo
      { x: W * 0.62, y: H * 0.58, vx: -0.18, vy: 0.24, radius: 140, r: 58, g: 78, b: 178, strength: 0.32 },
    ];

    // ── Font ──────────────────────────────────────────────────────────────
    // Read the exact hashed family name that next/font assigns to Inter
    const fontFamily =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-body")
        .trim() || "sans-serif";

    let rafId: number;

    const tick = () => {
      // Clear
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";

      // Dark background
      ctx.fillStyle = "#0d0c0b";
      ctx.fillRect(0, 0, W, H);

      // Ambient blobs
      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        g.addColorStop(0, `rgba(${b.r},${b.g},${b.b},${b.strength})`);
        g.addColorStop(1, `rgba(${b.r},${b.g},${b.b},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }

      // Connecting lines
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            const a = (1 - dist / CONNECT_DIST) * 0.14;
            ctx.strokeStyle = `rgba(240,235,225,${a})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Particles
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,235,225,${p.alpha})`;
        ctx.fill();
      }

      // ── Mask: clip everything to the "21" letterforms ───────────────────
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = "#fff";
      ctx.font = `900 340px ${fontFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("21", W / 2, H / 2 + 12); // +12 optical centering
      ctx.globalCompositeOperation = "source-over";

      // ── Update positions ─────────────────────────────────────────────────
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }

      for (const b of blobs) {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < b.radius * 0.4 || b.x > W - b.radius * 0.4) b.vx *= -1;
        if (b.y < b.radius * 0.4 || b.y > H - b.radius * 0.4) b.vy *= -1;
      }

      rafId = requestAnimationFrame(tick);
    };

    // Wait for fonts before first draw so "21" renders in the correct typeface
    document.fonts.ready.then(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={W}
      height={H}
      aria-hidden="true"
      style={{
        position: "absolute",
        right: -28,
        top: "50%",
        transform: "translateY(-50%)",
        pointerEvents: "none",
        // pull it up a touch so it sits in the name-block zone
        marginTop: -40,
      }}
    />
  );
}
