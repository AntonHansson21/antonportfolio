"use client";

import { useEffect, useState } from "react";
import AnimatedLogo from "@/components/logo/AnimatedLogo";
import TransitionLink from "@/components/ui/TransitionLink";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Showroom", href: "/showroom" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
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
        backgroundColor: scrolled ? "var(--nav-bg-scrolled)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled
          ? "1px solid var(--color-border)"
          : "1px solid transparent",
      }}
    >
      <div className="flex items-center justify-between max-w-screen-xl mx-auto">
        <TransitionLink href="/" aria-label="Anton Hansson - home" style={{ color: "var(--color-text)" }}>
          <AnimatedLogo
            size={64}
            delay={0.3}
          />
        </TransitionLink>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <TransitionLink
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide transition-colors duration-200"
              style={{ color: "var(--color-muted)" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--color-text)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--color-muted)")
              }
            >
              {link.label}
            </TransitionLink>
          ))}
        </nav>

        <span
          className="text-xs font-mono tabular-nums select-none"
          style={{ color: "var(--color-muted)", opacity: 0.4 }}
        >
          21
        </span>
      </div>
    </header>
  );
}
