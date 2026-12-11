import type { NavState } from "./types";

const PATH_TO_PAGE: Record<string, string> = { "/about": "about", "/more": "more", "/": "home" };

/**
 * False when a link points to a section (e.g. /about#leadership) that the
 * admin has turned off. Links to anything else are always visible.
 */
export function isLinkVisible(path: string, nav: NavState[] | undefined): boolean {
  if (!nav) return true;
  const [route, hash] = path.split("#");
  if (!hash) return true;
  const page = PATH_TO_PAGE[route];
  const entry = nav.find((n) => n.anchor === hash && (!page || n.page === page));
  return entry ? entry.enabled : true;
}

/** Navigates to a route and smoothly scrolls to its #anchor, offset for the fixed header. */
export function scrollToHash(hash: string | undefined, delay = 300) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  setTimeout(() => {
    const section = document.getElementById(hash);
    if (!section) return;
    const y = section.getBoundingClientRect().top + window.pageYOffset - 160;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, delay);
}
