"use client";

import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ShowroomHero() {
  return (
    <section className="relative overflow-hidden px-6 md:px-10 pt-[88px] pb-20 md:pb-28 max-w-screen-xl mx-auto">
      {/* Decorative background number */}
      <motion.span
        className="absolute right-0 top-[72px] font-mono select-none pointer-events-none leading-none"
        style={{
          fontSize: "clamp(12rem, 30vw, 26rem)",
          fontWeight: 800,
          color: "transparent",
          WebkitTextStroke: "1px #2c2825",
          fontFamily: "var(--font-display)",
          lineHeight: 0.9,
        }}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.4, delay: 0.4, ease: EASE }}
        aria-hidden
      >
        21
      </motion.span>

      <div className="relative pt-16 md:pt-24">
        {/* Label */}
        <motion.p
          className="mb-4"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.75rem",
            fontWeight: 400,
            color: "#c0481e",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
        >
          Showroom
        </motion.p>

        {/* Headline */}
        <div style={{ overflow: "hidden" }}>
          <motion.h1
            className="leading-none tracking-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-display)",
              fontWeight: 700,
              color: "#f0ebe1",
            }}
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: EASE }}
          >
            Things built
          </motion.h1>
        </div>
        <div style={{ overflow: "hidden" }}>
          <motion.h1
            className="leading-none tracking-tight"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-display)",
              fontWeight: 700,
              color: "#f0ebe1",
              marginLeft: "clamp(1rem, 6vw, 5rem)",
            }}
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
          >
            on the side.
          </motion.h1>
        </div>

        {/* Subline */}
        <motion.p
          className="mt-8 max-w-sm"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(0.95rem, 1.8vw, 1.1rem)",
            color: "#7a7063",
            fontWeight: 400,
            lineHeight: 1.65,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
        >
          Branding, experiments, and personal projects made outside of work
          hours.
        </motion.p>
      </div>
    </section>
  );
}
