import { useRef, useState } from "react";
import { Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import {
  apiErrorMessage,
  useDeleteMediaMutation,
  useGetMediaQuery,
  useUploadMediaMutation,
} from "../../../../../cms/api/cms.api";
import { getMediaUrl } from "../../../../../utils/media";
import { checkImageFile } from "./image_rules";

interface Props {
  onSelect: (url: string) => void;
  onClose: () => void;
}

/** Grid of uploaded images. Pick one, upload a new one, or delete unused ones. */
export default function MediaLibraryModal({ onSelect, onClose }: Props) {
  const { data: media, isLoading } = useGetMediaQuery();
  const [uploadMedia, { isLoading: uploading }] = useUploadMediaMutation();
  const [deleteMedia] = useDeleteMediaMutation();
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const handleUpload = async (file?: File) => {
    if (!file) return;
    const problem = checkImageFile(file);
    if (problem) return toast.error(problem);
    try {
      const asset = await uploadMedia({ file }).unwrap();
      toast.success("Image uploaded");
      onSelect(asset.url);
    } catch (err) {
      toast.error(apiErrorMessage(err, "Upload failed"));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMedia(id).unwrap();
      toast.success("Image deleted");
    } catch (err) {
      toast.error(apiErrorMessage(err, "Could not delete the image"));
    } finally {
      setConfirmDelete(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-xl w-full max-w-4xl max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Media library"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-[#0B2545]">Media library</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fileInput.current?.click()}
              disabled={uploading}
              className="flex items-center gap-2 px-4 py-2 bg-[#D4A34A] text-white rounded-lg text-sm font-medium disabled:opacity-60"
            >
              <Upload className="w-4 h-4" />
              {uploading ? "Uploading..." : "Upload new image"}
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(e) => {
                handleUpload(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <button onClick={onClose} aria-label="Close" className="p-2 rounded-lg hover:bg-gray-100">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 overflow-y-auto">
          {isLoading && <p className="text-gray-500 text-center py-10">Loading images...</p>}
          {!isLoading && (media ?? []).length === 0 && (
            <p className="text-gray-500 text-center py-10">No images uploaded yet. Upload one to get started.</p>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {(media ?? []).map((m) => (
              <div key={m.id} className="relative group border rounded-lg overflow-hidden">
                <button
                  onClick={() => onSelect(m.url)}
                  className="block w-full h-32 bg-gray-50"
                  title={`Use ${m.filename}`}
                >
                  <img src={getMediaUrl(m.url)} alt={m.alt ?? m.filename} className="w-full h-full object-cover" />
                </button>
                <div className="flex items-center justify-between px-2 py-1 text-xs text-gray-600">
                  <span className="truncate" title={m.filename}>{m.filename}</span>
                  {confirmDelete === m.id ? (
                    <span className="flex gap-1 shrink-0">
                      <button onClick={() => handleDelete(m.id)} className="text-red-600 font-semibold">Delete</button>
                      <button onClick={() => setConfirmDelete(null)} className="text-gray-500">Cancel</button>
                    </span>
                  ) : (
                    <button
                      onClick={() => setConfirmDelete(m.id)}
                      aria-label={`Delete ${m.filename}`}
                      className="text-gray-400 hover:text-red-600 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Deleting an image removes it everywhere it is used on the website.
          </p>
        </div>
      </div>
    </div>
  );
}
