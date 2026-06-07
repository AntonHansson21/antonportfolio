const words = [
  "user research",
  "·",
  "interaction design",
  "·",
  "information architecture",
  "·",
  "21",
  "·",
  "prototyping",
  "·",
  "usability testing",
  "·",
  "design systems",
  "·",
  "conversion optimisation",
  "·",
  "accessibility",
  "·",
  "journey mapping",
  "·",
];

export default function Marquee() {
  const repeated = [...words, ...words];

  return (
    <div
      className="overflow-hidden py-2 border-y"
      style={{ borderColor: "var(--color-border)" }}
    >
      <div className="marquee-track flex whitespace-nowrap">
        {repeated.map((word, i) => (
          <span
            key={i}
            className="text-xs tracking-widest uppercase px-3 select-none"
            style={{
              color: word === "21" ? "var(--color-accent)" : "var(--color-muted)",
              opacity: word === "·" ? 0.35 : 0.55,
              fontFamily: "var(--font-display)",
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
