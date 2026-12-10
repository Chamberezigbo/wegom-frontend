import { useEffect, useState } from "react";
import { Link, useBlocker, useParams } from "react-router-dom";
import { ArrowLeft, RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import {
  apiErrorMessage,
  useGetSchemasQuery,
  useGetSectionsQuery,
  useResetSectionMutation,
  useUpdateSectionMutation,
} from "../../../../../cms/api/cms.api";
import { SectionForm } from "./fields";

type Values = Record<string, unknown>;

const SectionEditor = () => {
  const { key = "" } = useParams();
  const { data: schemas, isLoading: loadingSchemas } = useGetSchemasQuery();
  const { data: sections, isLoading: loadingSections } = useGetSectionsQuery();
  const [updateSection, { isLoading: saving }] = useUpdateSectionMutation();
  const [resetSection, { isLoading: resetting }] = useResetSectionMutation();

  const def = schemas?.find((s) => s.key === key);
  const section = sections?.find((s) => s.key === key);

  const [values, setValues] = useState<Values | null>(null);
  const [savedJson, setSavedJson] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  // Load the saved content once, and again after a reset.
  useEffect(() => {
    if (section && values === null) {
      setValues(section.content);
      setSavedJson(JSON.stringify(section.content));
    }
  }, [section, values]);

  const dirty = values !== null && JSON.stringify(values) !== savedJson;

  // Warn before leaving with unsaved changes.
  const blocker = useBlocker(({ currentLocation, nextLocation }) =>
    dirty && currentLocation.pathname !== nextLocation.pathname,
  );
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  if (loadingSchemas || loadingSections) return <p className="p-6 text-gray-500">Loading...</p>;
  if (!def || !section) {
    return (
      <div className="p-6">
        <p className="text-red-600 mb-4">This section does not exist.</p>
        <Link to="/dashboard/content" className="text-[#D4A34A] underline">Back to Website Content</Link>
      </div>
    );
  }

  const save = async () => {
    if (!values) return;
    try {
      const updated = await updateSection({ key, content: values }).unwrap();
      setValues(updated.content);
      setSavedJson(JSON.stringify(updated.content));
      toast.success("Saved. The website has been updated.");
    } catch (err) {
      toast.error(apiErrorMessage(err, "Could not save. Please check the form."));
    }
  };

  const reset = async () => {
    try {
      const updated = await resetSection(key).unwrap();
      setValues(updated.content);
      setSavedJson(JSON.stringify(updated.content));
      toast.success("Restored the original content.");
    } catch (err) {
      toast.error(apiErrorMessage(err, "Could not restore the original content"));
    } finally {
      setConfirmReset(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto font-inter pb-24">
      <Link
        to={`/dashboard/content?page=${section.page}`}
        className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-[#0B2545] mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> Back to sections
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0B2545]">{def.label}</h1>
          <p className="text-sm text-gray-500">
            {section.enabled ? "Shown on the website" : "Hidden from the website (you can still edit it)"}
          </p>
        </div>
        {confirmReset ? (
          <div className="flex items-center gap-2 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            <span className="text-red-700">Replace this section with the original content?</span>
            <button onClick={reset} disabled={resetting} className="font-semibold text-red-700 hover:underline">
              Yes, restore
            </button>
            <button onClick={() => setConfirmReset(false)} className="text-gray-600 hover:underline">
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <RotateCcw className="w-4 h-4" /> Restore original
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {values && <SectionForm fields={def.fields} values={values} onChange={setValues} />}
      </div>

      {/* Sticky save bar */}
      <div className="fixed bottom-0 right-0 left-0 md:left-66 bg-white border-t border-gray-200 px-6 py-3 flex items-center justify-end gap-3 z-30">
        {dirty && <span className="text-sm text-amber-700 mr-auto">You have unsaved changes</span>}
        <button
          onClick={() => {
            setValues(JSON.parse(savedJson));
          }}
          disabled={!dirty || saving}
          className="px-4 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-40"
        >
          Discard changes
        </button>
        <button
          onClick={save}
          disabled={!dirty || saving}
          className="flex items-center gap-2 px-5 py-2 text-sm bg-[#D4A34A] text-white rounded-lg font-medium disabled:opacity-40"
        >
          <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save changes"}
        </button>
      </div>

      {blocker.state === "blocked" && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h2 className="text-lg font-semibold text-[#0B2545] mb-2">Leave without saving?</h2>
            <p className="text-sm text-gray-600 mb-6">Your changes to this section have not been saved.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => blocker.reset()} className="px-4 py-2 text-sm border border-gray-300 rounded-lg">
                Stay
              </button>
              <button onClick={() => blocker.proceed()} className="px-4 py-2 text-sm bg-red-600 text-white rounded-lg">
                Leave
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SectionEditor;
