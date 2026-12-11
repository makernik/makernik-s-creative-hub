import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { focusMainOnHash } from "@/lib/focusMainOnHash";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    focusMainOnHash();
    window.addEventListener("hashchange", focusMainOnHash);
    return () => window.removeEventListener("hashchange", focusMainOnHash);
  }, []);

  // Give this page its own title so tabs and screen readers can tell it apart from the homepage.
  // Put the previous title back when leaving, so the homepage title (set in index.html) returns.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page not found | makernik";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-mk-3 py-section">
        <h1 className="type-display">Page not found</h1>
        <p className="type-body-lg mt-mk-3 text-muted-foreground">That page doesn’t exist.</p>
        <Link
          to="/"
          className="focus-ring type-ui mt-mk-5 inline-flex min-h-mk-6 w-fit items-center bg-primary px-mk-4 text-primary-foreground hover:bg-makernik-button-primary-hover active:bg-makernik-button-primary-pressed"
        >
          Back to the homepage
        </Link>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
