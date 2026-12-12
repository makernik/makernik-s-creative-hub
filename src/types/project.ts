export type ProjectCategory = "digital" | "physical";

/**
 * Fields a project can still be missing. Listed per project in `todo` so the gaps are visible in the
 * data file. These are never rendered on the site; a page just leaves the empty section out.
 */
export type ProjectTodo = "summary" | "details" | "screenshot" | "source";

export interface Project {
  /** URL segment for the detail page: /projects/<slug>. Lowercase letters, digits and hyphens. */
  slug: string;
  title: string;
  description: string;
  /** Longer line already published with the project. Optional. */
  summary?: string;
  /**
   * Longer write-up for the detail page, one string per paragraph. Optional. Only add text Nik wrote or
   * approved; the detail page leaves the section out while this is missing.
   */
  details?: string[];
  /** Real screenshot path. "/placeholder.svg" means no screenshot yet and is never shown. */
  image: string;
  category: ProjectCategory;
  tags: string[];
  link?: string;
  github?: string;
  featured?: boolean;
  status?: "live" | "in-progress" | "paused" | "coming-soon";
  /**
   * Google Play listing for an Android app. Optional. While the value still contains "PLACEHOLDER" the
   * listing is not live, and the detail page shows the button as not live yet.
   */
  playStoreUrl?: string;
  /** What Nik still needs to supply for this project. Not rendered. */
  todo?: ProjectTodo[];
}
