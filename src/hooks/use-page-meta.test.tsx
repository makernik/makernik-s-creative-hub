import { beforeEach, describe, expect, it } from "vitest";
import { act, render } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useNavigate } from "react-router-dom";
import { applyMetaToDocument, homeMeta } from "@/lib/seo";
import { useRouteMeta } from "./use-page-meta";

describe("useRouteMeta", () => {
  beforeEach(() => {
    document.head.innerHTML = '<title>x</title><meta name="description" content="x" /><link rel="canonical" href="x" />';
  });

  function Harness({ to }: { to?: string }) {
    useRouteMeta();
    const navigate = useNavigate();
    return <button onClick={() => navigate(to ?? "/")}>go</button>;
  }

  const mount = (start: string) =>
    render(
      <MemoryRouter initialEntries={[start]}>
        <Routes>
          <Route path="*" element={<Harness to="/projects/hidelog" />} />
        </Routes>
      </MemoryRouter>,
    );

  it("sets the project title, description and canonical, and clears noindex when moving to a real page", () => {
    const { getByText } = mount("/nope");
    expect(document.title).toBe("Page not found | makernik");
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex");
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();

    act(() => getByText("go").click());
    expect(document.title).toBe("Hidelog | makernik");
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://hello.makernik.com/projects/hidelog/",
    );
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
  });

  it("applyMetaToDocument creates tags that are missing", () => {
    document.head.innerHTML = "";
    applyMetaToDocument(homeMeta);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe("https://hello.makernik.com/");
    expect(document.head.querySelector('meta[property="og:image"]')?.getAttribute("content")).toBe(homeMeta.image);
  });
});
