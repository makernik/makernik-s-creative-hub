import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Served as the static page dist/lotrdle/index.html (a second Vite entry, see vite.config.ts), so
// /lotrdle works on GitHub Pages even though the SPA's 404.html fallback doesn't restore deep links.
const Lotrdle = () => (
  <div className="flex min-h-screen flex-col bg-background">
    <a href="#main" className="skip-link">
      Skip to content
    </a>
    <Header />
    <main id="main" className="flex-1 px-mk-3 py-section md:px-mk-5 md:py-section-lg">
      <div className="mx-auto max-w-xl">
        <h1 className="type-display text-balance">Lotrdle is coming back</h1>
        <div className="type-body-lg mt-mk-4 space-y-mk-3 text-muted-foreground">
          <p>
            Lotrdle was my Wordle-style game where the answers were names from The Lord of the Rings, made
            before The New York Times bought Wordle.
          </p>
          <p>The original files are lost for now, but Lotrdle is coming back. Thanks for stopping by in the meantime.</p>
        </div>
        <a
          href="/"
          className="focus-ring type-ui mt-mk-5 inline-flex min-h-mk-6 w-fit items-center bg-primary px-mk-4 text-primary-foreground hover:bg-makernik-button-primary-hover active:bg-makernik-button-primary-pressed"
        >
          Back to the homepage
        </a>
      </div>
    </main>
    <Footer />
  </div>
);

export default Lotrdle;
