import { describe, expect, it } from "vitest";
import { getProjectBySlug, hasRealImage, projectPath, projects } from "./projects";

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
      expect(todo.includes("source")).toBe(!project.github);
    }
  });
});
