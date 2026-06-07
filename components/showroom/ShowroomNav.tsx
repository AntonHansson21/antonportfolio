"use client";

import { useEffect, useState } from "react";
import AnimatedLogo from "@/components/logo/AnimatedLogo";
import TransitionLink from "@/components/ui/TransitionLink";

export default function ShowroomNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-3 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(14,13,12,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled
          ? "1px solid #2c2825"
          : "1px solid transparent",
      }}
    >
      <div className="flex items-center justify-between max-w-screen-xl mx-auto">
        <TransitionLink href="/" aria-label="Anton Hansson — back to portfolio">
          <AnimatedLogo size={64} color="#f0ebe1" delay={0.2} />
        </TransitionLink>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "Work", href: "/" },
            { label: "Showroom", href: "/showroom", active: true },
            { label: "Contact", href: "/#contact" },
          ].map((link) => (
            <TransitionLink
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide transition-colors duration-200"
              style={{
                color: link.active ? "#f0ebe1" : "#7a7063",
                fontWeight: link.active ? 500 : 400,
              }}
              onMouseEnter={(e) => {
                if (!link.active)
                  (e.target as HTMLElement).style.color = "#f0ebe1";
              }}
              onMouseLeave={(e) => {
                if (!link.active)
                  (e.target as HTMLElement).style.color = "#7a7063";
              }}
            >
              {link.label}
            </TransitionLink>
          ))}
        </nav>

        <span
          className="text-xs font-mono tabular-nums select-none"
          style={{ color: "#7a7063", opacity: 0.4 }}
        >
          21
        </span>
      </div>
    </header>
  );
}
