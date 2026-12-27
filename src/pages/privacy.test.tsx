import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Privacy from "./Privacy";
import CoinDropPrivacy from "./CoinDropPrivacy";
import ProjectDetail from "./ProjectDetail";
import Footer from "@/components/layout/Footer";

const renderAt = (path: string, element: ReactElement) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path={path} element={element} />
      </Routes>
    </MemoryRouter>,
  );

describe("privacy pages", () => {
  it("renders the approved portfolio privacy policy", () => {
    renderAt("/privacy", <Privacy />);
    expect(screen.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeInTheDocument();
    expect(screen.getByText("Last updated: December 26, 2026")).toBeInTheDocument();
    expect(
      screen.getByText(
        "This privacy policy explains how MakerNik handles information when you visit hello.makernik.com, the MakerNik portfolio site. makernik.com redirects to this site.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "https://hello.makernik.com/coin-drop/privacy" })).toHaveAttribute(
      "href",
      "/coin-drop/privacy",
    );
    expect(screen.getByRole("link", { name: "https://standingkit.com/privacy" })).toHaveAttribute(
      "href",
      "https://standingkit.com/privacy",
    );
    expect(screen.getByRole("link", { name: "hello@makernik.com" })).toHaveAttribute(
      "href",
      "mailto:hello@makernik.com",
    );
  });

  it("renders the approved Coin Drop privacy policy", () => {
    renderAt("/coin-drop/privacy", <CoinDropPrivacy />);
    expect(screen.getByRole("heading", { level: 1, name: "Coin Drop Privacy Policy" })).toBeInTheDocument();
    expect(screen.getByText("Last updated: December 26, 2026")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Coin Drop does not collect or share your personal information. It works offline, has no ads, has no in-app purchases, and does not need an account.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "hello@makernik.com" })).toHaveAttribute(
      "href",
      "mailto:hello@makernik.com",
    );
  });

  it("puts a Privacy link in the footer", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
  });

  it("puts a Privacy policy link on the Coin Drop project page", () => {
    render(
      <MemoryRouter initialEntries={["/projects/coin-drop"]}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/coin-drop/privacy");
  });
});
