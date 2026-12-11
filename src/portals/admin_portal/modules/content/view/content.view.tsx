import { Link, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowUp, ExternalLink, Pencil } from "lucide-react";
import { toast } from "sonner";
import {
  apiErrorMessage,
  useGetSectionsQuery,
  useReorderSectionsMutation,
  useUpdateSectionMutation,
} from "../../../../../cms/api/cms.api";
import type { AdminSection, CmsPage } from "../../../../../cms/types";
import { PAGES } from "../content_constants";


function Toggle({ checked, disabled, onChange, label }: {
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 ${checked ? "bg-[#D4A34A]" : "bg-gray-300"}`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`}
      />
    </button>
  );
}

const ContentView = () => {
  const [params, setParams] = useSearchParams();
  const page = (PAGES.find((p) => p.page === params.get("page"))?.page ?? "home") as CmsPage;
  const pageInfo = PAGES.find((p) => p.page === page)!;

  const { data: sections, isLoading, isError } = useGetSectionsQuery(page);
  const [updateSection, { isLoading: toggling }] = useUpdateSectionMutation();
  const [reorder, { isLoading: reordering }] = useReorderSectionsMutation();

  const sorted = [...(sections ?? [])].sort((a, b) => a.order - b.order);
  const fixed = page === "layout";

  const toggle = async (section: AdminSection, enabled: boolean) => {
    try {
      await updateSection({ key: section.key, enabled }).unwrap();
      toast.success(`${section.label} is now ${enabled ? "shown" : "hidden"} on the website`);
    } catch (err) {
      toast.error(apiErrorMessage(err, "Could not update the section"));
    }
  };

  const move = async (index: number, dir: -1 | 1) => {
    const keys = sorted.map((s) => s.key);
    const target = index + dir;
    [keys[index], keys[target]] = [keys[target], keys[index]];
    try {
      await reorder({ page, keys }).unwrap();
    } catch (err) {
      toast.error(apiErrorMessage(err, "Could not reorder the sections"));
    }
  };

  return (
    <div className="max-w-5xl mx-auto font-inter">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#0B2545]">Website Content</h1>
        <p className="text-gray-600 text-sm mt-1">
          Choose a page, then show or hide its sections, change their order, or edit their text and pictures.
          Changes appear on the website as soon as you save.
        </p>
      </div>

      {/* Page tabs */}
      <div className="flex flex-wrap gap-2 mb-6" role="tablist">
        {PAGES.map((p) => (
          <button
            key={p.page}
            role="tab"
            aria-selected={p.page === page}
            onClick={() => setParams({ page: p.page })}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${p.page === page
              ? "bg-[#0B2545] text-white"
              : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <h2 className="font-semibold text-[#0B2545]">{pageInfo.label} sections</h2>
          <a
            href={pageInfo.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-sm text-[#D4A34A] hover:underline"
          >
            View on website <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {isLoading && <p className="p-6 text-gray-500">Loading sections...</p>}
        {isError && <p className="p-6 text-red-600">Could not load the sections. Please refresh the page.</p>}

        <ul className="divide-y divide-gray-100">
          {sorted.map((section, index) => (
            <li key={section.key} className="flex items-center gap-3 px-5 py-4">
              {!fixed && (
                <div className="flex flex-col">
                  <button
                    onClick={() => move(index, -1)}
                    disabled={index === 0 || reordering}
                    aria-label={`Move ${section.label} up`}
                    className="p-0.5 text-gray-500 hover:text-[#0B2545] disabled:opacity-30"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => move(index, 1)}
                    disabled={index === sorted.length - 1 || reordering}
                    aria-label={`Move ${section.label} down`}
                    className="p-0.5 text-gray-500 hover:text-[#0B2545] disabled:opacity-30"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="flex-1 min-w-0">
                <p className={`font-medium ${section.enabled ? "text-gray-900" : "text-gray-400"}`}>{section.label}</p>
                <p className="text-xs text-gray-500">
                  {section.enabled ? "Shown on the website" : "Hidden from the website"} · Last changed{" "}
                  {new Date(section.updatedAt).toLocaleString()}
                </p>
              </div>

              {!fixed && (
                <Toggle
                  checked={section.enabled}
                  disabled={toggling}
                  label={`Show ${section.label}`}
                  onChange={(v) => toggle(section, v)}
                />
              )}

              <Link
                to={`/dashboard/content/${section.key}`}
                className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
              >
                <Pencil className="w-4 h-4" /> Edit
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ContentView;
