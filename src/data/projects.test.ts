import { describe, expect, it } from "vitest";
import {
  COIN_DROP_PLAY_STORE_URL,
  getProjectBySlug,
  hasRealImage,
  isPlaceholderPlayStoreUrl,
  otherProjects,
  projectPath,
  projects,
  statusLabel,
} from "./projects";

describe("projects data", () => {
  it("gives every project a unique, URL-safe slug", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("looks projects up by slug and returns undefined for unknown slugs", () => {
    expect(getProjectBySlug("mazemaker")?.title).toBe("MazeMaker");
    expect(getProjectBySlug("nope")).toBeUndefined();
    expect(getProjectBySlug(undefined)).toBeUndefined();
    expect(projectPath({ slug: "hidelog" })).toBe("/projects/hidelog");
  });

  it("keeps each project's todo list in step with the fields it is missing", () => {
    for (const project of projects) {
      const todo = project.todo ?? [];
      expect(todo.includes("summary")).toBe(!project.summary);
      expect(todo.includes("details")).toBe(!project.details?.length);
      expect(todo.includes("screenshot")).toBe(!hasRealImage(project));
      // Physical builds have no public source repo to list.
      expect(todo.includes("source")).toBe(project.category !== "physical" && !project.github);
    }
  });

  it("lists Coin Drop as coming soon, with the Google Play URL in one place", () => {
    const coinDrop = getProjectBySlug("coin-drop");
    expect(coinDrop?.title).toBe("Coin Drop");
    expect(coinDrop?.status).toBe("coming-soon");
    expect(statusLabel("coming-soon")).toBe("coming soon");
    expect(coinDrop?.playStoreUrl).toBe(COIN_DROP_PLAY_STORE_URL);
    expect(projectPath({ slug: "coin-drop" })).toBe("/projects/coin-drop");
    expect(otherProjects.map((project) => project.slug)).toContain("coin-drop");
  });

  it("treats a Google Play URL as not live only while it holds the placeholder", () => {
    expect(isPlaceholderPlayStoreUrl(COIN_DROP_PLAY_STORE_URL)).toBe(true);
    expect(isPlaceholderPlayStoreUrl("https://play.google.com/store/apps/details?id=com.makernik.coindrop")).toBe(false);
  });
});
