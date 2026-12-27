import { ReactNode, useLayoutEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

/** Shared shell for the privacy policy pages: skip link, header, a reading column, and the footer. */
const PolicyLayout = ({ children }: { children: ReactNode }) => {
  // React Router keeps the previous page's scroll position. A policy page should open at the title.
  // Force an instant jump: html { scroll-behavior: smooth } otherwise animates the reset.
  useLayoutEffect(() => {
    const html = document.documentElement;
    const previous = html.style.getPropertyValue("scroll-behavior");
    const previousPriority = html.style.getPropertyPriority("scroll-behavior");
    html.style.setProperty("scroll-behavior", "auto", "important");
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    if (previous) html.style.setProperty("scroll-behavior", previous, previousPriority);
    else html.style.removeProperty("scroll-behavior");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <article className="px-mk-3 py-section md:px-mk-5 md:py-section-lg">
          <div className="mx-auto max-w-6xl">{children}</div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default PolicyLayout;
