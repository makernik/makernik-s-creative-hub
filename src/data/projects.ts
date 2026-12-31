import { Project } from "@/types";

/** Placeholder Google Play URL for Coin Drop. Replace with the real listing URL when it is live. */
export const COIN_DROP_PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=PLACEHOLDER";

/** True when a Google Play URL is still the placeholder, so the listing is not live yet. */
export const isPlaceholderPlayStoreUrl = (url: string) => url.includes("PLACEHOLDER");

/** Status text for display. "coming-soon" reads "coming soon", shown as "Coming soon" by the capitalize class. */
export const statusLabel = (status: NonNullable<Project["status"]>) =>
  status === "coming-soon" ? "coming soon" : status;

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
    description: "A hide tanning logbook with step-by-step guidelines.",
    image: "/placeholder.svg",
    category: "digital",
    tags: ["Web App"],
    link: "https://hidelog.lovable.app",
    status: "live",
    // TODO(nik): summary (one line for the Sheet row), details (longer write-up), a real screenshot for
    // `image`, and a `github` source link if the code is public.
    todo: ["summary", "details", "screenshot", "source"],
  },
  {
    slug: "mece-taxonomy",
    title: "MECE Taxonomy",
    description: "A free Agent Skill that turns a messy dropdown or picklist into a list people can actually pick from.",
    summary:
      "Paste a dropdown, or describe the field, and the agent returns two or three options, a MECE checklist, a plain-language usability check, and a decision note you can paste into a requirements document.",
    image: "/placeholder.svg",
    category: "digital",
    tags: ["Agent Skill", "Claude", "Cursor", "Business Analysis"],
    link: "https://github.com/makernik/mece-taxonomy/releases/latest",
    github: "https://github.com/makernik/mece-taxonomy",
    status: "live",
    // TODO(nik): details (longer write-up, one string per paragraph) and a real screenshot for `image`.
    todo: ["details", "screenshot"],
  },
  {
    slug: "coin-drop",
    title: "Coin Drop",
    description: "A physics coin pusher game for Android, with an aimed dropper and haptics.",
    image: "/placeholder.svg",
    category: "digital",
    tags: ["Android Game"],
    status: "coming-soon",
    // Google Play listing. PLACEHOLDER until the store listing is live; swap in the real URL here.
    playStoreUrl: COIN_DROP_PLAY_STORE_URL,
    // TODO(nik): summary, details (longer write-up), a real screenshot for `image`, and a `github` source link.
    todo: ["summary", "details", "screenshot", "source"],
  },
  {
    slug: "mapped-together",
    title: "Mapped Together",
    description: "Custom illustrated maps of the places you've been together, made for photo books and prints.",
    image: "/images/projects/mapped-together.jpg",
    category: "digital",
    tags: ["Custom Maps"],
    link: "https://mappedtogether.com",
    status: "live",
    // TODO(nik): summary (one line for the Sheet row), details (longer write-up), and a `github` source link if the code is public.
    todo: ["summary", "details", "source"],
  },
  {
    slug: "wax-seal-spoon",
    title: "Wax seal spoon",
    description:
      "A hand-hammered copper spoon for melting sealing wax, with a riveted joint, a wooden handle and a wooden stand that holds it over a tea light.",
    image: "/images/projects/wax-seal-spoon.jpg",
    category: "physical",
    tags: ["Copper", "Woodworking"],
    status: "live",
    // TODO(nik): summary (one line for the Sheet row) and details (longer write-up).
    todo: ["summary", "details"],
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
