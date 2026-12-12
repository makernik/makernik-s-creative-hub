import path from "node:path";
import { describe, expect, it } from "vitest";
import { createCardRenderer } from "./og-card";

const root = path.resolve(__dirname, "../..");

describe("og card", () => {
  const renderer = createCardRenderer(root);

  it("renders a 1200x630 PNG for a normal project", () => {
    const png = renderer.render({ title: "MazeMaker", blurb: "Make and Print mazes at home!", kind: "Web App" });
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
  });

  it("copes with a very long name and blurb, and with no kind", () => {
    const png = renderer.render({
      title: "An extraordinarily long project name that keeps going and going",
      blurb: "word ".repeat(200),
    });
    expect(png.readUInt32BE(16)).toBe(1200);
  });
});
