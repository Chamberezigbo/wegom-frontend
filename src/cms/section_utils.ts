import type { CmsPage } from "./types";
import { useGetPageQuery } from "./api/cms.api";

/** Splits a textarea value into paragraphs (separated by empty lines). */
export function paragraphs(text?: string): string[] {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Content of one section of a page (or undefined if it is turned off). */
export function usePageSection<T>(page: CmsPage, key: string): { content?: T; isLoading: boolean } {
  const { data, isLoading } = useGetPageQuery(page);
  const section = data?.sections.find((s) => s.key === key);
  return { content: section?.content as T | undefined, isLoading };
}
