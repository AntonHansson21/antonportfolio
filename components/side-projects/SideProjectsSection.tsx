import { sideProjects } from "@/data/side-projects";

const statusLabel: Record<string, string> = {
  live: "Live",
  wip: "In progress",
  concept: "Concept",
};

export default function SideProjectsSection() {
  return (
    <section
      id="off-the-clock"
      className="px-6 md:px-10 py-20 md:py-28 border-t"
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="mb-12">
          <h2
            style={{
              fontSize: "0.75rem",
              fontFamily: "var(--font-display)",
              color: "var(--color-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.18em",
            }}
          >
            Off the clock
          </h2>
        </div>

        {/* Simple list layout - no cards, just a clean grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
          {sideProjects.map((project) => (
            <div key={project.title} className="group">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3
                  className="leading-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
                    fontWeight: 500,
                    color: "var(--color-text)",
                  }}
                >
                  {project.title}
                </h3>
                {project.status && (
                  <span
                    className="text-xs shrink-0 mt-1"
                    style={{ color: "var(--color-muted)", opacity: 0.6 }}
                  >
                    {statusLabel[project.status]}
                  </span>
                )}
              </div>
              <p
                className="text-sm"
                style={{ color: "var(--color-muted)" }}
              >
                {project.subtitle}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs"
                    style={{ color: "var(--color-muted)", opacity: 0.55 }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
