import { usePageSection } from "../../../../cms/section_utils";
import type { NewsHeaderContent } from "../../../../cms/types";

const FALLBACK = ["News", "Announcements", "Press Release"];

/**
 * News categories are the filter tabs of the public News page (edited under
 * Website Content > News page), so every post matches a filter.
 */
export function useNewsCategories(current?: string): string[] {
  const { content } = usePageSection<NewsHeaderContent>("news", "news.header");
  const list = content?.categories?.map((c) => c.label).filter(Boolean) ?? FALLBACK;
  // Keep a post's existing category selectable even if it was removed from the tabs.
  return current && !list.includes(current) ? [...list, current] : list;
}
