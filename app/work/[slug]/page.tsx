import { notFound } from "next/navigation";
import Image from "next/image";
import { workEntries } from "@/data/work";
import Nav from "@/components/nav/Nav";
import TransitionLink from "@/components/ui/TransitionLink";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return workEntries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const entry = workEntries.find((e) => e.slug === slug);
  if (!entry) return {};
  return {
    title: `${entry.company} — Anton Hansson`,
    description: entry.description,
  };
}

export default async function WorkCaseStudy({ params }: Props) {
  const { slug } = await params;
  const entry = workEntries.find((e) => e.slug === slug);
  if (!entry) notFound();

  const currentIndex = workEntries.findIndex((e) => e.slug === slug);
  const prev = workEntries[currentIndex - 1] ?? null;
  const next = workEntries[currentIndex + 1] ?? null;

  return (
    <div data-work>
      <Nav />

      <main className="min-h-screen">
        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div
          className="px-6 md:px-10 pt-32 pb-16 max-w-screen-xl mx-auto"
        >
          {/* Back link */}
          <TransitionLink
            href="/#work"
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase mb-12 transition-opacity hover:opacity-100"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-muted)",
              opacity: 0.6,
            }}
          >
            <span>←</span>
            <span>Work</span>
          </TransitionLink>

          <div className="grid md:grid-cols-[1fr_auto] gap-8 items-end">
            <div>
              {/* Company logo */}
              {entry.logo && (
                <div className="mb-8">
                  <Image
                    src={entry.logo}
                    alt={`${entry.company} logo`}
                    width={160}
                    height={48}
                    style={{
                      height: 36,
                      width: "auto",
                      objectFit: "contain",
                      objectPosition: "left center",
                      // invert to white on dark background
                      filter: "brightness(0) invert(1)",
                      opacity: 0.9,
                    }}
                  />
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full border"
                    style={{
                      borderColor: "var(--color-border)",
                      color: "var(--color-muted)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Company */}
              <h1
                className="leading-none tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(3.5rem, 9vw, 7rem)",
                  fontWeight: 700,
                  color: "var(--color-text)",
                  lineHeight: 0.92,
                }}
              >
                {entry.company}
              </h1>
            </div>

            {/* Role + years */}
            <div
              className="md:text-right"
              style={{ paddingBottom: "0.25rem" }}
            >
              <p
                className="text-sm"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text)",
                  fontWeight: 500,
                }}
              >
                {entry.role}
              </p>
              <p
                className="text-sm mt-1 tabular-nums"
                style={{ color: "var(--color-muted)" }}
              >
                {entry.years}
              </p>
            </div>
          </div>

          {/* Accent bar */}
          <div
            className="mt-10 h-px w-full"
            style={{ backgroundColor: entry.accentColor, opacity: 0.4 }}
          />
        </div>

        {/* ── Metrics ─────────────────────────────────────────────────────── */}
        {entry.metrics && (
          <div
            className="px-6 md:px-10 py-14 border-b"
            style={{
              borderColor: "var(--color-border)",
              backgroundColor: "var(--color-surface)",
            }}
          >
            <div className="max-w-screen-xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
              {entry.metrics.map((m) => (
                <div key={m.label}>
                  <p
                    className="leading-none"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2rem, 5vw, 3.25rem)",
                      fontWeight: 700,
                      color: entry.accentColor,
                    }}
                  >
                    {m.value}
                  </p>
                  <p
                    className="mt-2 text-xs leading-snug"
                    style={{
                      color: "var(--color-muted)",
                      fontFamily: "var(--font-body)",
                      maxWidth: "14ch",
                    }}
                  >
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Body copy ───────────────────────────────────────────────────── */}
        <div className="px-6 md:px-10 py-16 max-w-screen-xl mx-auto">
          <div className="grid md:grid-cols-[200px_1fr] gap-12 md:gap-20">

            {/* Overview */}
            <Section label="Overview">
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--color-muted)" }}
              >
                {entry.overview}
              </p>
            </Section>

            {/* Challenge */}
            {entry.challenge && (
              <Section label="Challenge">
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "var(--color-muted)" }}
                >
                  {entry.challenge}
                </p>
              </Section>
            )}

            {/* Approach */}
            {entry.approach && (
              <Section label="Approach">
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "var(--color-muted)" }}
                >
                  {entry.approach}
                </p>
              </Section>
            )}

            {/* Highlights */}
            <Section label="Highlights">
              <ul className="space-y-3">
                {entry.highlights.map((h, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span
                      className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: entry.accentColor }}
                    />
                    <span
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--color-text)", opacity: 0.85 }}
                    >
                      {h}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </div>

        {/* ── Prev / Next ──────────────────────────────────────────────────── */}
        <div
          className="border-t px-6 md:px-10 py-12 max-w-screen-xl mx-auto grid grid-cols-2 gap-4"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div>
            {prev && (
              <TransitionLink
                href={`/work/${prev.slug}`}
                className="group inline-flex flex-col gap-1"
              >
                <span
                  className="text-xs tracking-widest uppercase transition-opacity group-hover:opacity-100"
                  style={{
                    color: "var(--color-muted)",
                    opacity: 0.5,
                    fontFamily: "var(--font-body)",
                  }}
                >
                  ← Previous
                </span>
                <span
                  className="text-lg font-semibold transition-colors"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text)",
                  }}
                >
                  {prev.company}
                </span>
              </TransitionLink>
            )}
          </div>
          <div className="text-right">
            {next && (
              <TransitionLink
                href={`/work/${next.slug}`}
                className="group inline-flex flex-col gap-1 items-end"
              >
                <span
                  className="text-xs tracking-widest uppercase transition-opacity group-hover:opacity-100"
                  style={{
                    color: "var(--color-muted)",
                    opacity: 0.5,
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Next →
                </span>
                <span
                  className="text-lg font-semibold"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text)",
                  }}
                >
                  {next.company}
                </span>
              </TransitionLink>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// ── Section layout helper ──────────────────────────────────────────────────────

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="pt-1">
        <p
          className="text-xs tracking-widest uppercase sticky top-24"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--color-muted)",
            opacity: 0.5,
          }}
        >
          {label}
        </p>
      </div>
      <div className="pb-12 border-b" style={{ borderColor: "var(--color-border)" }}>
        {children}
      </div>
    </>
  );
}
