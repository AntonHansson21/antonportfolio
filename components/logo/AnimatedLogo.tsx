"use client";

import { motion, useAnimation, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];
const sleep = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));

// Paths from public/logo.svg (viewBox 0 0 609 450)
const PATH_A =
  "M247.86 135.06L167.73 273.85L122.86 351.58L66.24 449.66H0L247.86 20.36L382.47 253.5H316.23L247.86 135.06Z";
const PATH_H_ACCENT =
  "M462.92 392.29L495.72 449.66H429.48L396.36 392.29H462.92Z";
const PATH_H_MAIN =
  "M608.96 449.66H542.72L486.1 351.58H325.85L382.47 449.66H316.23L214.74 273.85L247.86 216.49L292.73 294.21H452.98L283.12 0H349.35L608.96 449.66Z";

const VB_W = 609;
const VB_H = 450;
const ASPECT = VB_W / VB_H; // ~1.353 — logo is rectangular
const SW = 11; // stroke width relative to 450-unit viewBox height

type Props = {
  size?: number;
  color?: string;
  className?: string;
  delay?: number;
  static?: boolean;
};

export default function AnimatedLogo({
  size = 120,
  color = "currentColor",
  className,
  delay = 0,
  static: isStatic = false,
}: Props) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = !isStatic && !prefersReducedMotion;

  // All hooks must be called unconditionally before any early return
  const aStroke = useAnimation();
  const hStroke = useAnimation(); // shared by both H paths
  const fills = useAnimation();   // shared by all three fill paths
  const active = useRef(true);

  useEffect(() => {
    if (!shouldAnimate) return;
    active.current = true;

    async function loop() {
      // ── Reset to blank ───────────────────────────────
      aStroke.set({ pathLength: 0, opacity: 1 });
      hStroke.set({ pathLength: 0, opacity: 1 });
      fills.set({ opacity: 0 });

      if (delay > 0) await sleep(delay * 1000);
      if (!active.current) return;

      while (active.current) {
        // ── Forward: A draws in ──────────────────────
        aStroke.start({ pathLength: 1 }, { duration: 1.1, ease: EASE });

        // H starts 0.85 s in, overlapping A's tail
        await sleep(850);
        if (!active.current) return;
        hStroke.start({ pathLength: 1 }, { duration: 0.9, ease: EASE });

        // Wait for H to finish
        await sleep(900);
        if (!active.current) return;

        // Fill crossfades in, strokes fade out
        aStroke.start({ opacity: 0 }, { duration: 0.35, ease: EASE });
        hStroke.start({ opacity: 0 }, { duration: 0.35, ease: EASE });
        await fills.start({ opacity: 1 }, { duration: 0.7, ease: EASE });
        if (!active.current) return;

        // ── Hold 2 s ─────────────────────────────────
        await sleep(2000);
        if (!active.current) return;

        // ── Backward: fill fades, strokes reappear ───
        aStroke.start({ opacity: 1 }, { duration: 0.35, ease: EASE });
        hStroke.start({ opacity: 1 }, { duration: 0.35, ease: EASE });
        await fills.start({ opacity: 0 }, { duration: 0.35, ease: EASE });
        if (!active.current) return;

        // H un-draws, then A follows
        hStroke.start({ pathLength: 0 }, { duration: 0.9, ease: EASE });
        await sleep(100); // brief overlap
        if (!active.current) return;
        await aStroke.start({ pathLength: 0 }, { duration: 1.1, ease: EASE });
        if (!active.current) return;

        // ── Hold 2 s ─────────────────────────────────
        await sleep(2000);
        if (!active.current) return;
      }
    }

    loop();

    return () => {
      active.current = false;
      aStroke.stop();
      hStroke.stop();
      fills.stop();
    };
  }, [shouldAnimate]); // eslint-disable-line react-hooks/exhaustive-deps

  const w = Math.round(size * ASPECT);
  const h = size;

  // Static / reduced-motion: plain filled SVG, no JS
  if (!shouldAnimate) {
    return (
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Anton Hansson"
        role="img"
      >
        <path d={PATH_A} fill={color} />
        <path d={PATH_H_ACCENT} fill={color} />
        <path d={PATH_H_MAIN} fill={color} />
      </svg>
    );
  }

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Anton Hansson"
      role="img"
    >
      {/* ── Stroke layer ────────────────────────────── */}
      <motion.path
        d={PATH_A}
        fill="none"
        stroke={color}
        strokeWidth={SW}
        strokeLinejoin="round"
        animate={aStroke}
        initial={{ pathLength: 0, opacity: 1 }}
      />
      <motion.path
        d={PATH_H_ACCENT}
        fill="none"
        stroke={color}
        strokeWidth={SW}
        strokeLinejoin="round"
        animate={hStroke}
        initial={{ pathLength: 0, opacity: 1 }}
      />
      <motion.path
        d={PATH_H_MAIN}
        fill="none"
        stroke={color}
        strokeWidth={SW}
        strokeLinejoin="round"
        animate={hStroke}
        initial={{ pathLength: 0, opacity: 1 }}
      />

      {/* ── Fill layer ──────────────────────────────── */}
      <motion.path
        d={PATH_A}
        fill={color}
        animate={fills}
        initial={{ opacity: 0 }}
      />
      <motion.path
        d={PATH_H_ACCENT}
        fill={color}
        animate={fills}
        initial={{ opacity: 0 }}
      />
      <motion.path
        d={PATH_H_MAIN}
        fill={color}
        animate={fills}
        initial={{ opacity: 0 }}
      />
    </svg>
  );
}
