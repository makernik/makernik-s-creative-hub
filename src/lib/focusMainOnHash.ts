/**
 * Moves keyboard focus to <main id="main"> when the URL points at it (the skip link, or a link to
 * "/#main"). Browsers scroll to a fragment target but only move focus there if it can take focus, and
 * some skip the move; focusing it here keeps Tab going from the main content instead of the header.
 */
export function focusMainOnHash() {
  if (window.location.hash !== "#main") return;
  focusElement("main");
}

/**
 * Moves keyboard focus to the element with this id and scrolls it into view. Sections and <main> carry
 * tabIndex={-1} so they can take focus without joining the tab order. The scroll respects the
 * element's scroll margin, which keeps it below the sticky header.
 */
export function focusElement(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  target.focus({ preventScroll: true });
  target.scrollIntoView();
  return true;
}

/**
 * Id of the section a nav link points at ("/#builds" -> "builds"), or null if that section is not on
 * the current page.
 */
export function sectionIdFromHref(href: string) {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return null;
  const id = href.slice(hashIndex + 1);
  return id && document.getElementById(id) ? id : null;
}

/**
 * sessionStorage key set by the mobile menu when a section link leads to another page (for example
 * from the not-found page to "/#builds"). The homepage reads it once it has loaded and moves focus to
 * that section. Only menu choices set it, so opening a "/#builds" link directly does not move focus.
 */
export const PENDING_SECTION_FOCUS_KEY = "makernik:focus-section";

export function rememberSectionFocus(id: string) {
  try {
    sessionStorage.setItem(PENDING_SECTION_FOCUS_KEY, id);
  } catch {
    // Storage can be unavailable (private mode, blocked storage); focus then stays where the browser puts it.
  }
}

export function focusRememberedSection() {
  let id: string | null = null;
  try {
    id = sessionStorage.getItem(PENDING_SECTION_FOCUS_KEY);
    if (id) sessionStorage.removeItem(PENDING_SECTION_FOCUS_KEY);
  } catch {
    return;
  }
  if (!id || window.location.hash !== `#${id}`) return;
  const target = document.getElementById(id);
  if (target?.tagName !== "SECTION") return;
  focusElement(id);
  keepBelowHeaderAfterLoad(target);
}

/**
 * On a fresh page load with a hash, the browser does its own scroll to the fragment, which can land
 * the section partly under the sticky header (seen at 390px: #builds landed 41px from the top, under
 * the 65px header). Once loading and scrolling have settled, scroll the section into view again if it
 * is under the header, unless the visitor has scrolled or moved focus elsewhere in the meantime.
 */
function keepBelowHeaderAfterLoad(target: HTMLElement) {
  let interrupted = false;
  let lastScrollAt = performance.now();
  let timer = 0;
  const onUserInput = () => {
    interrupted = true;
  };
  const inputEvents = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
  inputEvents.forEach((type) => window.addEventListener(type, onUserInput, { passive: true }));

  const finish = () => {
    window.clearTimeout(timer);
    window.removeEventListener("scroll", onScroll);
    inputEvents.forEach((type) => window.removeEventListener(type, onUserInput));
    if (interrupted || document.activeElement !== target) return;
    const header = document.querySelector("header");
    const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
    if (target.getBoundingClientRect().top < headerBottom) target.scrollIntoView();
  };

  // Wait until scrolling has been quiet for a moment (the browser's smooth scroll to the fragment
  // can take close to a second), then check.
  const checkQuiet = () => {
    if (performance.now() - lastScrollAt >= 250) finish();
    else timer = window.setTimeout(checkQuiet, 250);
  };
  const onScroll = () => {
    lastScrollAt = performance.now();
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  const start = () => {
    lastScrollAt = performance.now();
    timer = window.setTimeout(checkQuiet, 250);
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}