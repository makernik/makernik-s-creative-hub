import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-mk-3 py-section">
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
