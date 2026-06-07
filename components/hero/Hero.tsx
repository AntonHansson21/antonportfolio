"use client";

import Marquee from "./Marquee";
import StockholmTime from "./StockholmTime";
import Currently from "./Currently";
import TwentyOneCanvas from "./TwentyOneCanvas";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      {/* "21" animated canvas — right edge, slightly overflowing */}
      <TwentyOneCanvas />

      {/* Marquee sits flush against the nav */}
      <div className="pt-[88px]">
        <Marquee />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-between px-6 md:px-10 pt-12 pb-16 max-w-screen-xl mx-auto w-full">

        {/* Name block - editorial asymmetry */}
        <div className="mt-4">
          {/* "Hansson" - lighter, smaller, acts as a label */}
          <p
            className="leading-none tracking-tight mb-1"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.5rem, 3.5vw, 3rem)",
              fontWeight: 300,
              color: "var(--color-muted)",
              marginLeft: 0,
            }}
          >
            Hansson
          </p>

          {/* "Anton" - the main event, offset right */}
          <h1
            className="leading-none tracking-tight"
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
        </div>

        {/* Bottom: positioning + time */}
        <div>
          <div
            className="border-t pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-end"
            style={{ borderColor: "var(--color-border)" }}
          >
            <p
              className="leading-snug max-w-sm"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.05rem, 2vw, 1.35rem)",
                color: "var(--color-muted)",
                fontWeight: 400,
              }}
            >
              Digital experience designer building football storefronts at{" "}
              <span style={{ color: "var(--color-text)", fontWeight: 500 }}>
                Unisport
              </span>{" "}
              - and other things on the side.
            </p>

            <div className="flex flex-col items-start md:items-end gap-3">
              <StockholmTime />
              <Currently />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
