"use client";

import AnimatedLogo from "@/components/logo/AnimatedLogo";
import TransitionLink from "@/components/ui/TransitionLink";

export default function ShowroomFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="px-6 md:px-10 pt-16 pb-10"
      style={{ borderTop: "1px solid #2c2825" }}
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          <div>
            <p
              className="mb-3"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.4rem, 3.5vw, 2.5rem)",
                fontWeight: 600,
                color: "#f0ebe1",
                lineHeight: 1.15,
              }}
            >
              See the work.
            </p>
            <TransitionLink
              href="/#work"
              className="inline-flex items-center gap-2 group"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(0.85rem, 1.6vw, 1rem)",
                color: "#c0481e",
                fontWeight: 500,
                textDecoration: "underline",
                textUnderlineOffset: "4px",
                textDecorationColor: "rgba(192, 72, 30, 0.4)",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "0.7")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.opacity = "1")
              }
            >
              Back to portfolio →
            </TransitionLink>
          </div>
        </div>

        <div style={{ opacity: 0.2 }}>
          <AnimatedLogo size={40} color="#f0ebe1" static />
        </div>

        <div
          className="flex items-center justify-between mt-8 pt-6"
          style={{ borderTop: "1px solid #2c2825" }}
        >
          <span
            className="text-xs"
            style={{ color: "#7a7063", opacity: 0.5 }}
          >
            &copy; {year} Anton Hansson
          </span>
          <span
            className="text-xs font-mono tabular-nums"
            style={{ color: "#7a7063", opacity: 0.25 }}
          >
            21
          </span>
        </div>
      </div>
    </footer>
  );
}
