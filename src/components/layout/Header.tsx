import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { featuredProject, navLinks } from "@/data";
import { focusElement, rememberSectionFocus, sectionIdFromHref } from "@/lib/focusMainOnHash";

const ctaClass =
  "focus-ring type-ui min-h-mk-6 items-center justify-center bg-primary px-mk-3 text-primary-foreground transition-colors hover:bg-makernik-button-primary-hover active:bg-makernik-button-primary-pressed";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const mazeLink = featuredProject?.link;

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a");
    first?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  // After a section link in the mobile menu is chosen, close the menu and move focus to that section,
  // so keyboard and screen reader users carry on from the section instead of the top of the page.
  // The link unmounts with the menu, which would otherwise drop focus to the page body.
  const pendingSectionRef = useRef<string | null>(null);
  const onMenuSectionClick = (href: string) => () => {
    const id = sectionIdFromHref(href);
    if (!id && href.includes("#")) {
      // The section is on another page (this is the not-found page). The browser loads that page;
      // leave a note so the homepage moves focus to the section once it is there.
      rememberSectionFocus(href.slice(href.indexOf("#") + 1));
    }
    pendingSectionRef.current = id;
    closeMenu();
  };
  useEffect(() => {
    if (isMobileMenuOpen || !pendingSectionRef.current) return;
    const id = pendingSectionRef.current;
    pendingSectionRef.current = null;
    focusElement(id);
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-mk-3 px-mk-3 md:h-20 md:px-mk-5">
        {/* Brand lockup: logo/svg/horizontal-navy.svg from makernik/brand. 32px tall on desktop, 28px on
            mobile (108px ink, above the 96px minimum). Horizontal lockup on every size; never the mark alone. */}
        <a
          href="/"
          className="tap-target focus-ring inline-flex items-center"
        >
          <img src="/brand/horizontal-navy.svg" alt="makernik" className="h-7 w-auto md:h-8" />
        </a>

        <nav className="hidden items-center gap-mk-5 md:flex" aria-label="Sections">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="tap-target focus-ring type-ui text-muted-foreground hover:text-makernik-link-hover-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-mk-3">
          {mazeLink && (
            <a href={mazeLink} className={`${ctaClass} hidden md:inline-flex`}>
              Make a maze
            </a>
          )}
          <button
            ref={menuButtonRef}
            type="button"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center text-foreground md:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="site-menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            <span className="sr-only">{isMobileMenuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div ref={menuRef} id="site-menu" className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-mk-1 px-mk-3 py-mk-3" aria-label="Sections">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="focus-ring type-body-lg px-mk-1 py-mk-2 text-foreground hover:text-makernik-link-hover-text"
                onClick={onMenuSectionClick(link.href)}
              >
                {link.label}
              </a>
            ))}
            {mazeLink && (
              <a href={mazeLink} className={`${ctaClass} mt-mk-3 inline-flex`} onClick={closeMenu}>
                Make a maze
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
