import { sideProjects } from "@/data/side-projects";
import ShowroomCard from "./ShowroomCard";

export default function ShowroomGrid() {
  return (
    <section className="px-6 md:px-10 pb-28 max-w-screen-xl mx-auto">
      <div
        className="mb-10 flex items-center gap-4"
        style={{ borderTop: "1px solid #2c2825", paddingTop: "2.5rem" }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.7rem",
            fontWeight: 400,
            color: "#7a7063",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
          }}
        >
          Projects
        </h2>
        <span
          className="font-mono text-xs tabular-nums"
          style={{ color: "#2c2825" }}
        >
          {sideProjects.length}
        </span>
      </div>

      <div>
        {sideProjects.map((project, i) => (
          <ShowroomCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
