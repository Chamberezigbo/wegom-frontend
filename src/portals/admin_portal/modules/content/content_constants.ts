import type { CmsPage, ScalarField } from "../../../../cms/types";

/** Pages listed in the Website Content screen, with their public address. */
export const PAGES: { page: CmsPage; label: string; url: string }[] = [
  { page: "home", label: "Home", url: "/" },
  { page: "about", label: "About", url: "/about" },
  { page: "more", label: "More", url: "/more" },
  { page: "news", label: "News page", url: "/news-updates" },
  { page: "events", label: "Events calendar", url: "/events-calendar" },
  { page: "layout", label: "Header, footer & SEO", url: "/" },
];

/** Empty value for a new list item. */
export function emptyItem(fields: ScalarField[]): Record<string, unknown> {
  return Object.fromEntries(
    fields.map((f) => [f.name, f.type === "boolean" ? false : f.type === "number" ? null : ""]),
  );
}

