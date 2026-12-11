import type { ComponentType } from "react";
import type { CmsPage, PublicSection } from "./types";
import { useGetPageQuery } from "./api/cms.api";

/** Map of section key to the component that renders it (receives `content`). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SectionRegistry = Record<string, ComponentType<{ content: any }>>;

function PageSkeleton() {
  return (
    <div className="container mx-auto px-6 py-24 space-y-6 animate-pulse" aria-busy="true">
      <div className="h-10 w-1/3 bg-gray-200 rounded" />
      <div className="h-4 w-2/3 bg-gray-200 rounded" />
      <div className="h-64 w-full bg-gray-100 rounded-2xl" />
    </div>
  );
}

/**
 * Renders the enabled sections of a CMS page in the admin's order.
 * Sections with a nav anchor are wrapped in an element with that id.
 */
export function PageSections({ page, registry }: { page: CmsPage; registry: SectionRegistry }) {
  const { data, isLoading, isError } = useGetPageQuery(page);

  if (isLoading) return <PageSkeleton />;
  if (isError || !data) {
    return (
      <div className="container mx-auto px-6 py-24 text-center text-gray-600">
        This page could not be loaded. Please check your connection and try again.
      </div>
    );
  }

  return (
    <>
      {data.sections.map((section: PublicSection) => {
        const Component = registry[section.key];
        if (!Component) return null;
        return section.anchor ? (
          <div key={section.key} id={section.anchor}>
            <Component content={section.content} />
          </div>
        ) : (
          <Component key={section.key} content={section.content} />
        );
      })}
    </>
  );
}
