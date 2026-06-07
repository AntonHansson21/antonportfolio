import { workEntries } from "@/data/work";
import WorkCard from "./WorkCard";

export default function WorkSection() {
  return (
    <section
      id="work"
      className="px-6 md:px-10 py-20 md:py-28 max-w-screen-xl mx-auto"
    >
      <div className="mb-12 flex items-baseline justify-between">
        <h2
          style={{
            fontSize: "0.75rem",
            fontFamily: "var(--font-display)",
            color: "var(--color-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.18em",
          }}
        >
          Selected work
        </h2>
        <span
          className="text-xs font-mono"
          style={{ color: "var(--color-muted)", opacity: 0.4 }}
        >
          {workEntries.length} roles
        </span>
      </div>

      <div>
        {workEntries.map((entry, i) => (
          <WorkCard key={entry.company} entry={entry} index={i} />
        ))}
      </div>
    </section>
  );
}
