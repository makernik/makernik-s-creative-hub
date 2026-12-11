import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "mazemaker",
    title: "MazeMaker",
    description: "Make and Print mazes at home!",
    summary: "A small web app that generates printable PDF maze packs.",
    image: "/placeholder.svg",
    category: "digital",
    tags: ["Web App"],
    link: "https://maze.makernik.com",
    github: "https://github.com/makernik/MazeMaker",
    featured: true,
    status: "live",
    // TODO(nik): details (longer write-up, one string per paragraph) and a real screenshot for `image`.
    todo: ["details", "screenshot"],
  },
  {
    slug: "hidelog",
    title: "Hidelog",
    description: "A personal log for capturing patterns, reflections, and daily notes in a simple, focused way.",
    image: "/placeholder.svg",
    category: "digital",
    tags: ["Web App"],
    link: "https://hidelog.lovable.app",
    status: "live",
    // TODO(nik): summary (one line for the Sheet row), details (longer write-up), a real screenshot for
    // `image`, and a `github` source link if the code is public.
    todo: ["summary", "details", "screenshot", "source"],
  },
];

export const featuredProject = projects.find((project) => project.featured) ?? projects[0];

export const otherProjects = projects.filter((project) => !project.featured);

export const getProjectBySlug = (slug: string | undefined) => projects.find((project) => project.slug === slug);

/** Path of a project's detail page. */
export const projectPath = (project: Pick<Project, "slug">) => `/projects/${project.slug}`;

/** True when `image` is a real screenshot rather than the shared placeholder. */
export const hasRealImage = (project: Pick<Project, "image">) =>
  Boolean(project.image) && !project.image.endsWith("placeholder.svg");
