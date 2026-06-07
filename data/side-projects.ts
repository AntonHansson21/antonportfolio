export type SideProject = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  link?: string;
  status?: "live" | "wip" | "concept";
};

export const sideProjects: SideProject[] = [
  {
    title: "Regmyr & Jansson",
    subtitle: "Branding & web",
    description: "Placeholder - add project description here.",
    tags: ["Branding", "Web"],
    status: "wip",
  },
  {
    title: "Personal brand",
    subtitle: "Identity & system",
    description: "Placeholder - add project description here.",
    tags: ["Identity", "Design system"],
    status: "wip",
  },
  {
    title: "Side experiment",
    subtitle: "Digital",
    description: "Placeholder - add project description here.",
    tags: ["Experiment"],
    status: "concept",
  },
  {
    title: "Home projects",
    subtitle: "Interior & space",
    description: "Placeholder - add project description here.",
    tags: ["Interior"],
    status: "wip",
  },
];
