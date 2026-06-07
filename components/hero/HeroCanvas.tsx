"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  MotionValue,
} from "framer-motion";
import Marquee from "./Marquee";
import StockholmTime from "./StockholmTime";
import Currently from "./Currently";

// ── Projects ──────────────────────────────────────────────────────────────────

const PROJECTS = [
  { id: "unisport",    title: "Unisport",         role: "UX & Product Design",   color: "#1B3528", href: "#" },
  { id: "cdon",        title: "CDON",             role: "Product Design",         color: "#26183A", href: "#" },
  { id: "trijo",       title: "Trijo",            role: "Brand & UX",            color: "#3A2314", href: "#" },
  { id: "puma",        title: "Puma Campaign",    role: "Retail Media",          color: "#14233A", href: "#" },
  { id: "pdp",         title: "PDP Redesign",     role: "UX Design",             color: "#3A1426", href: "#" },
  { id: "translation", title: "Translation Tool", role: "Product & Process",     color: "#143A26", href: "#" },
  { id: "storefront",  title: "Storefront UX",    role: "Digital Experience",    color: "#263A14", href: "#" },
  { id: "retail",      title: "Retail Media",     role: "Campaign Strategy",     color: "#3A2614", href: "#" },
] as const;

type Project = (typeof PROJECTS)[number];

// ── Types ─────────────────────────────────────────────────────────────────────

type TileInfo = {
  id: string;
  project: Project;
  /** Center x of tile in wordmark state — px from sticky container left */
  wx: number;
  /** Center y of tile in wordmark state — px from sticky container top  */
  wy: number;
  /** Center x of tile in grid state */
  gx: number;
  /** Center y of tile in grid state */
  gy: number;
  /** 0–1 stagger offset applied to scroll range start */
  stagger: number;
};

// ── Layout constants ──────────────────────────────────────────────────────────

const TILE_W = 252;
const TILE_H = 148;
const TILE_GAP = 14;
const GRID_COLS = 4;
const NUM_TILES = PROJECTS.length; // 8
const NAV_H = 88;
const MARQUEE_H = 40;
const USABLE_TOP = NAV_H + MARQUEE_H;

// ── Tile sub-component (each tile owns its useTransform hooks) ────────────────

function Tile({
  info,
  progress,
  draggable,
}: {
  info: TileInfo;
  progress: MotionValue<number>;
  draggable: boolean;
}) {
  // Stagger: later tiles start their transition slightly later
  const t0 = 0.07 + info.stagger * 0.06;
  const t1 = 0.68;

  const x = useTransform(
    progress,
    [t0, t1],
    [info.wx - TILE_W / 2, info.gx - TILE_W / 2],
  );
  const y = useTransform(
    progress,
    [t0, t1],
    [info.wy - TILE_H / 2, info.gy - TILE_H / 2],
  );
  const opacity = useTransform(progress, [t0, t0 + 0.1], [0, 1]);
  const scale = useTransform(progress, [t0, t0 + 0.18], [0.65, 1]);
  const borderRadius = useTransform(progress, [t0, t1], [2, 10]);

  return (
    <motion.a
      href={info.project.href}
      drag={draggable}
      dragMomentum={false}
      whileDrag={{
        scale: 1.05,
        rotate: 2.5,
        zIndex: 60,
        boxShadow: "0 20px 56px rgba(0,0,0,0.28)",
        cursor: "grabbing",
      }}
      whileHover={
        draggable
          ? { scale: 1.025, boxShadow: "0 8px 28px rgba(0,0,0,0.18)" }
          : {}
      }
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        x,
        y,
        opacity,
        scale,
        borderRadius,
        width: TILE_W,
        height: TILE_H,
        backgroundColor: info.project.color,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "16px 18px",
        cursor: draggable ? "grab" : "pointer",
        userSelect: "none",
        willChange: "transform",
        textDecoration: "none",
        boxShadow: "0 2px 10px rgba(0,0,0,0.14)",
        overflow: "hidden",
        WebkitTapHighlightColor: "transparent",
      }}
    >
      {/* Subtle top-edge highlight */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "inherit",
          pointerEvents: "none",
        }}
      />
      <p
        style={{
          color: "rgba(240,235,225,0.45)",
          fontSize: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontFamily: "var(--font-body)",
          marginBottom: 5,
        }}
      >
        {info.project.role}
      </p>
      <h3
        style={{
          color: "#F0EBE1",
          fontSize: 20,
          fontWeight: 700,
          lineHeight: 1.18,
          fontFamily: "var(--font-display)",
        }}
      >
        {info.project.title}
      </h3>
    </motion.a>
  );
}

// ── Canvas sampling ───────────────────────────────────────────────────────────

function sampleAnton(
  antonEl: HTMLElement,
  stickyRect: DOMRect,
): { cx: number; cy: number }[] {
  const antonRect = antonEl.getBoundingClientRect();
  const aW = Math.ceil(antonRect.width);
  const aH = Math.ceil(antonRect.height);

  const canvas = document.createElement("canvas");
  canvas.width = aW;
  canvas.height = aH;
  const ctx = canvas.getContext("2d")!;

  const computedFs = parseFloat(window.getComputedStyle(antonEl).fontSize);
  ctx.fillStyle = "#000";
  ctx.font = `700 ${computedFs}px 'Space Grotesk', sans-serif`;
  ctx.textBaseline = "top";
  // Small top offset so ascenders aren't clipped
  ctx.fillText("Anton", 0, aH * 0.04);

  const { data } = ctx.getImageData(0, 0, aW, aH);

  // Sample a coarse grid to get letter-shape positions
  const sampleCols = 14;
  const sampleRows = 4;
  const cw = aW / sampleCols;
  const ch = aH / sampleRows;

  const hits: { cx: number; cy: number }[] = [];
  for (let r = 0; r < sampleRows; r++) {
    for (let c = 0; c < sampleCols; c++) {
      const px = Math.floor((c + 0.5) * cw);
      const py = Math.floor((r + 0.5) * ch);
      if (px >= aW || py >= aH) continue;
      const idx = (py * aW + px) * 4;
      if (data[idx + 3] > 80) hits.push({ cx: px, cy: py });
    }
  }

  return hits;
}

// ── Main component ────────────────────────────────────────────────────────────

export default function HeroCanvas() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const antonRef = useRef<HTMLHeadingElement>(null);

  const [tiles, setTiles] = useState<TileInfo[]>([]);
  const [draggable, setDraggable] = useState(false);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  // Wordmark + bottom info fade out
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const wordmarkY = useTransform(scrollYProgress, [0, 0.22], [0, -28]);
  const infoOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Enable drag once tiles are fully dispersed
  useEffect(
    () =>
      scrollYProgress.on("change", (v) => {
        setDraggable(v > 0.82);
      }),
    [scrollYProgress],
  );

  // Compute tile positions after mount + font load
  useEffect(() => {
    let cancelled = false;

    const compute = async () => {
      await document.fonts.ready;
      if (cancelled) return;

      const sticky = stickyRef.current;
      const anton = antonRef.current;
      if (!sticky || !anton) return;

      const stickyRect = sticky.getBoundingClientRect();
      const antonRect = anton.getBoundingClientRect();

      const hits = sampleAnton(anton, stickyRect);
      if (hits.length === 0) return;

      const aLeft = antonRect.left - stickyRect.left;
      const aTop = antonRect.top - stickyRect.top;
      const aW = antonRect.width;
      const aH = antonRect.height;

      // Pick NUM_TILES evenly-spread samples from hits
      const step = Math.max(1, hits.length / NUM_TILES);
      const selected = Array.from({ length: NUM_TILES }, (_, i) =>
        hits[Math.min(Math.floor(i * step), hits.length - 1)],
      );

      // Grid layout: centered horizontally, centered in usable vertical space
      const gridRows = Math.ceil(NUM_TILES / GRID_COLS);
      const gridW = GRID_COLS * TILE_W + (GRID_COLS - 1) * TILE_GAP;
      const gridH = gridRows * TILE_H + (gridRows - 1) * TILE_GAP;
      const usableH = stickyRect.height - USABLE_TOP;
      const gridStartX = (stickyRect.width - gridW) / 2 + TILE_W / 2;
      const gridStartY =
        USABLE_TOP + (usableH - gridH) / 2 + TILE_H / 2 + 8;

      const newTiles: TileInfo[] = selected.map((pt, i) => ({
        id: `tile-${i}`,
        project: PROJECTS[i % PROJECTS.length],
        wx: aLeft + (pt.cx / (Math.ceil(antonRect.width))) * aW,
        wy: aTop + (pt.cy / (Math.ceil(antonRect.height))) * aH,
        gx: gridStartX + (i % GRID_COLS) * (TILE_W + TILE_GAP),
        gy: gridStartY + Math.floor(i / GRID_COLS) * (TILE_H + TILE_GAP),
        stagger: i / Math.max(NUM_TILES - 1, 1),
      }));

      if (!cancelled) setTiles(newTiles);
    };

    compute();

    const onResize = () => {
      setTiles([]);
      compute();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section id="hero" style={{ backgroundColor: "var(--color-bg)" }}>
      {/* 250 vh gives ~150 vh of scroll for the animation */}
      <div ref={scrollRef} style={{ height: "250vh", position: "relative" }}>
        {/* Sticky viewport panel */}
        <div
          ref={stickyRef}
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            overflow: "hidden",
          }}
        >
          {/* Marquee — sits flush below nav */}
          <div style={{ paddingTop: NAV_H }}>
            <Marquee />
          </div>

          {/* Wordmark — fades + lifts on scroll */}
          <motion.div
            style={{
              opacity: wordmarkOpacity,
              y: wordmarkY,
              position: "absolute",
              top: USABLE_TOP + 24,
              left: "clamp(24px, 40px, 40px)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.5rem, 3.5vw, 3rem)",
                fontWeight: 300,
                color: "var(--color-muted)",
                lineHeight: 1,
                marginBottom: 4,
              }}
            >
              Hansson
            </p>
            <h1
              ref={antonRef}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-hero)",
                fontWeight: 700,
                color: "var(--color-text)",
                marginLeft: "clamp(1.5rem, 8vw, 7rem)",
                lineHeight: 0.88,
              }}
            >
              Anton
            </h1>
          </motion.div>

          {/* Project tiles — absolutely positioned, scroll-animated */}
          {tiles.map((info) => (
            <Tile
              key={info.id}
              info={info}
              progress={scrollYProgress}
              draggable={draggable}
            />
          ))}

          {/* Bottom info bar — fades out with wordmark */}
          <motion.div
            style={{
              opacity: infoOpacity,
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "0 clamp(24px, 40px, 40px) 56px",
              pointerEvents: "none",
              zIndex: 2,
            }}
          >
            <div
              style={{
                borderTop: "1px solid var(--color-border)",
                paddingTop: 20,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
                alignItems: "flex-end",
                maxWidth: 1280,
                margin: "0 auto",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.05rem, 2vw, 1.35rem)",
                  color: "var(--color-muted)",
                  fontWeight: 400,
                  lineHeight: 1.4,
                  maxWidth: 384,
                }}
              >
                Digital experience designer building football storefronts at{" "}
                <span
                  style={{ color: "var(--color-text)", fontWeight: 500 }}
                >
                  Unisport
                </span>{" "}
                — and other things on the side.
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 10,
                }}
              >
                <StockholmTime />
                <Currently />
              </div>
            </div>
          </motion.div>

          {/* Scroll nudge — fades immediately */}
          <motion.div
            style={{
              opacity: useTransform(scrollYProgress, [0, 0.06], [0.6, 0]),
              position: "absolute",
              bottom: 28,
              left: "50%",
              x: "-50%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              pointerEvents: "none",
              zIndex: 2,
            }}
          >
            <p
              style={{
                color: "var(--color-muted)",
                fontSize: 9,
                letterSpacing: "0.16em",
                fontFamily: "var(--font-body)",
                textTransform: "uppercase",
              }}
            >
              scroll
            </p>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              style={{
                display: "block",
                width: 1,
                height: 18,
                backgroundColor: "var(--color-border)",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
