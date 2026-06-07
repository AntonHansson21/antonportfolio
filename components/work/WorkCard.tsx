"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { WorkEntry } from "@/data/work";
import TransitionLink from "@/components/ui/TransitionLink";

type Props = {
  entry: WorkEntry;
  index: number;
};

export default function WorkCard({ entry, index }: Props) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div
      className="border-t"
      style={{ borderColor: "var(--color-border)" }}
    >
      <button
        className="w-full text-left py-7 md:py-9 group"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-4 flex-wrap">
              <h3
                className="leading-none tracking-tight transition-colors duration-150"
                style={{
                  fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)",
                  fontFamily: "var(--font-display)",
                  color: expanded ? "var(--color-text)" : "var(--color-text)",
                  fontWeight: 600,
                }}
              >
                {entry.company}
              </h3>
              <span
                className="text-sm tabular-nums shrink-0"
                style={{ color: "var(--color-muted)" }}
              >
                {entry.years}
              </span>
            </div>
            <p className="mt-1 text-sm" style={{ color: "var(--color-muted)" }}>
              {entry.role}
            </p>
          </div>

          {/* Toggle - simple text indicator instead of animated button */}
          <span
            className="shrink-0 mt-2 text-xs font-mono transition-colors duration-150"
            style={{
              color: expanded ? "var(--color-accent)" : "var(--color-muted)",
              opacity: 0.7,
            }}
          >
            {expanded ? "close" : "open"}
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            style={{ overflow: "hidden" }}
          >
            <div className="pb-10 grid md:grid-cols-2 gap-8 md:gap-16">
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--color-muted)" }}
              >
                {entry.description}
              </p>

              <ul className="space-y-3">
                {entry.highlights.map((h, i) => (
                  <li key={i} className="flex gap-3">
                    <span
                      className="mt-[7px] shrink-0 w-1 h-1 rounded-full"
                      style={{ backgroundColor: "var(--color-accent)" }}
                    />
                    <span
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--color-text)", opacity: 0.8 }}
                    >
                      {h}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Case study link */}
              <div className="mt-8 pb-2">
                <TransitionLink
                  href={`/work/${entry.slug}`}
                  className="inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-100"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text)",
                    fontWeight: 500,
                    opacity: 0.65,
                  }}
                >
                  View case study <span aria-hidden>→</span>
                </TransitionLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
