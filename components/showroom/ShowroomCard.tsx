"use client";

import { motion } from "framer-motion";
import type { SideProject } from "@/data/side-projects";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const statusConfig: Record<string, { label: string; color: string }> = {
  live:    { label: "Live",        color: "#86efac" },
  wip:     { label: "In progress", color: "#c0481e" },
  concept: { label: "Concept",     color: "#7a7063" },
};

interface ShowroomCardProps {
  project: SideProject;
  index: number;
}

export default function ShowroomCard({ project, index }: ShowroomCardProps) {
  const status = project.status ? statusConfig[project.status] : null;

  return (
    <motion.article
      className="group relative"
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay: index * 0.07, ease: EASE }}
    >
      {/* Top border — turns accent on hover via Tailwind group-hover */}
      <div className="h-px bg-[#2c2825] group-hover:bg-[#c0481e] transition-colors duration-300" />

      <div className="flex items-start justify-between gap-6 py-7 md:py-9">
        {/* Left: index + content */}
        <div className="flex gap-6 md:gap-10 flex-1 min-w-0">
          {/* Index */}
          <span
            className="font-mono text-xs pt-1 shrink-0 tabular-nums text-[#2c2825] group-hover:text-[#3d3530] transition-colors duration-300"
            style={{ fontWeight: 500, minWidth: "1.5rem" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Title — Tailwind handles hover color, inline handles everything else */}
            <h3
              className="leading-tight mb-1 text-[#f0ebe1] group-hover:text-white transition-colors duration-300"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.2rem, 2.8vw, 1.75rem)",
                fontWeight: 600,
              }}
            >
              {project.title}
            </h3>
            <p
              className="text-sm mb-5"
              style={{
                color: "#7a7063",
                fontFamily: "var(--font-display)",
                fontWeight: 400,
              }}
            >
              {project.subtitle}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 border border-[#2c2825] group-hover:border-[#3d3530] text-[#7a7063] transition-colors duration-300"
                  style={{
                    fontFamily: "var(--font-display)",
                    letterSpacing: "0.06em",
                    fontWeight: 400,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: status + arrow */}
        <div className="flex flex-col items-end justify-between self-stretch shrink-0 gap-4">
          {status && (
            <span
              className="text-xs font-mono"
              style={{ color: status.color, opacity: 0.85 }}
            >
              {status.label}
            </span>
          )}
          {/* Arrow — slides in from left on hover */}
          <span
            className="text-base opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
            style={{ color: "#c0481e" }}
            aria-hidden
          >
            →
          </span>
        </div>
      </div>
    </motion.article>
  );
}
