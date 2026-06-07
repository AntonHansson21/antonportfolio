"use client";

import AnimatedLogo from "@/components/logo/AnimatedLogo";

const socialLinks = [
  { label: "LinkedIn", href: "" },
  { label: "Dribbble", href: "" },
  { label: "Read.cv", href: "" },
];

const emailUser = "karl.anton.hansson";
const emailDomain = "hotmail.com";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="px-6 md:px-10 pt-20 md:pt-28 pb-10 border-t"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-bg)",
      }}
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 mb-24">
          {/* Left */}
          <div>
            <p
              className="mb-6 leading-tight tracking-tight"
              style={{
                fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                color: "var(--color-text)",
              }}
            >
              The inbox is open.
            </p>
            <a
              href={`mailto:${emailUser}@${emailDomain}`}
              className="inline-flex items-center gap-2 group"
            >
              <span
                className="underline underline-offset-4 decoration-1 transition-opacity duration-200 group-hover:opacity-70"
                style={{
                  color: "var(--color-accent)",
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(0.9rem, 1.8vw, 1.15rem)",
                  fontWeight: 500,
                  textDecorationColor: "var(--color-accent)",
                }}
              >
                {emailUser}@{emailDomain}
              </span>
            </a>
          </div>

          {/* Right */}
          <div className="flex flex-col justify-end">
            <ul className="space-y-2.5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href || "#"}
                    rel="noopener noreferrer"
                    target={link.href ? "_blank" : undefined}
                    className="text-sm transition-colors duration-150"
                    style={{ color: "var(--color-muted)" }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-text)")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-muted)")
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Logo - static, no re-animation in footer */}
        <div className="mb-10" style={{ opacity: 0.25 }}>
          <AnimatedLogo size={48} color="var(--color-text)" static />
        </div>

        <div
          className="flex items-center justify-between pt-6 border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          <span
            className="text-xs"
            style={{ color: "var(--color-muted)", opacity: 0.5 }}
          >
            &copy; {year} Anton Hansson
          </span>
          <span
            className="text-xs font-mono tabular-nums"
            style={{ color: "var(--color-muted)", opacity: 0.3 }}
          >
            21
          </span>
        </div>
      </div>
    </footer>
  );
}
