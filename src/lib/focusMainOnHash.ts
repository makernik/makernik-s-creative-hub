/**
 * Moves keyboard focus to <main id="main"> when the URL points at it (the skip link, or a link to
 * "/#main"). Browsers scroll to a fragment target but only move focus there if it can take focus, and
 * some skip the move; focusing it here keeps Tab going from the main content instead of the header.
 */
export function focusMainOnHash() {
  if (window.location.hash !== "#main") return;
  const main = document.getElementById("main");
  if (!main) return;
  main.focus({ preventScroll: true });
  main.scrollIntoView();
}
