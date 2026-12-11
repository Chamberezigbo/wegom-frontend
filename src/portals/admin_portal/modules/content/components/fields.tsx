import { useRef, useState } from "react";
import { ChevronDown, ChevronUp, ArrowDown, ArrowUp, ImageIcon, Plus, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import type { Field, ListField, ScalarField } from "../../../../../cms/types";
import { ICON_OPTIONS } from "../../../../../cms/icon_registry";
import { CmsIcon } from "../../../../../cms/icons";
import { apiErrorMessage, useUploadMediaMutation } from "../../../../../cms/api/cms.api";
import { getMediaUrl } from "../../../../../utils/media";
import MediaLibraryModal from "./media_library.modal";
import { checkImageFile } from "./image_rules";
import { emptyItem } from "../content_constants";

type Values = Record<string, unknown>;

const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A34A]/50 focus:border-[#D4A34A]";

function Label({ field, htmlFor }: { field: Field; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-800 mb-1">
      {field.label}
      {"required" in field && field.required && <span className="text-red-500"> *</span>}
    </label>
  );
}

function Help({ text }: { text?: string }) {
  return text ? <p className="text-xs text-gray-500 mt-1">{text}</p> : null;
}

// ---------- Image ----------

function ImageInput({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const [uploadMedia, { isLoading }] = useUploadMediaMutation();
  const [libraryOpen, setLibraryOpen] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const upload = async (file?: File) => {
    if (!file) return;
    const problem = checkImageFile(file);
    if (problem) return toast.error(problem);
    try {
      const asset = await uploadMedia({ file }).unwrap();
      onChange(asset.url);
      toast.success("Image uploaded. Remember to save.");
    } catch (err) {
      toast.error(apiErrorMessage(err, "Upload failed"));
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="w-40 h-28 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center shrink-0">
        {value ? (
          <img src={getMediaUrl(value)} alt="" className="w-full h-full object-cover" />
        ) : (
          <ImageIcon className="w-8 h-8 text-gray-300" />
        )}
      </div>
      <div className="flex-1 space-y-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={isLoading}
            className="flex items-center gap-1 px-3 py-1.5 bg-[#0B2545] text-white rounded-lg text-sm disabled:opacity-60"
          >
            <Upload className="w-4 h-4" /> {isLoading ? "Uploading..." : "Upload"}
          </button>
          <button
            type="button"
            onClick={() => setLibraryOpen(true)}
            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
            Choose from library
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg"
            >
              <X className="w-4 h-4" /> Remove
            </button>
          )}
        </div>
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="or paste an image link"
          className={inputClass}
        />
        <input
          ref={fileInput}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={(e) => {
            upload(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      {libraryOpen && (
        <MediaLibraryModal
          onClose={() => setLibraryOpen(false)}
          onSelect={(url) => {
            onChange(url);
            setLibraryOpen(false);
          }}
        />
      )}
    </div>
  );
}

// ---------- Scalars ----------

export function ScalarInput({
  field,
  value,
  onChange,
  idPrefix,
}: {
  field: ScalarField;
  value: unknown;
  onChange: (v: unknown) => void;
  idPrefix: string;
}) {
  const id = `${idPrefix}-${field.name}`;
  const text = typeof value === "string" ? value : value == null ? "" : String(value);

  let input;
  switch (field.type) {
    case "textarea":
      input = (
        <textarea
          id={id}
          value={text}
          onChange={(e) => onChange(e.target.value)}
          rows={Math.min(12, Math.max(3, text.split("\n").length + 1))}
          className={inputClass}
        />
      );
      break;
    case "number":
      input = (
        <input
          id={id}
          type="number"
          step="any"
          value={text}
          onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
          className={`${inputClass} max-w-xs`}
        />
      );
      break;
    case "boolean":
      return (
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-gray-800">
          <input
            id={id}
            type="checkbox"
            checked={value === true}
            onChange={(e) => onChange(e.target.checked)}
            className="w-4 h-4 accent-[#D4A34A]"
          />
          {field.label}
        </label>
      );
    case "image":
      input = <ImageInput id={id} value={text} onChange={onChange} />;
      break;
    case "icon":
      input = (
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-lg bg-[#D4A34A]/10 flex items-center justify-center text-[#D4A34A]">
            <CmsIcon name={text} className="w-5 h-5" />
          </span>
          <select id={id} value={text} onChange={(e) => onChange(e.target.value)} className={`${inputClass} max-w-xs`}>
            <option value="">(default)</option>
            {ICON_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      );
      break;
    default:
      input = (
        <input
          id={id}
          type={field.type === "email" ? "email" : field.type === "phone" ? "tel" : "text"}
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.type === "url" ? "/about#leadership or https://..." : undefined}
          className={inputClass}
        />
      );
  }

  return (
    <div>
      <Label field={field} htmlFor={id} />
      {input}
      <Help text={field.help} />
    </div>
  );
}

// ---------- Lists ----------

function itemSummary(item: Values, fields: ScalarField[]): string {
  const textField = fields.find((f) => ["text", "textarea", "email"].includes(f.type) && item[f.name]);
  const value = textField ? String(item[textField.name]) : "";
  return value.length > 60 ? `${value.slice(0, 60)}…` : value;
}

export function ListInput({
  field,
  value,
  onChange,
}: {
  field: ListField;
  value: unknown;
  onChange: (v: Values[]) => void;
}) {
  const items = Array.isArray(value) ? (value as Values[]) : [];
  const [open, setOpen] = useState<number | null>(null);
  const max = field.max ?? 100;

  const update = (index: number, next: Values) => onChange(items.map((it, i) => (i === index ? next : it)));
  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
    if (open === index) setOpen(target);
  };
  const remove = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
    setOpen(null);
  };
  const add = () => {
    onChange([...items, emptyItem(field.fields)]);
    setOpen(items.length);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <Label field={field} />
        <span className="text-xs text-gray-500">
          {items.length} / {max}
        </span>
      </div>
      <Help text={field.help} />

      <div className="space-y-2 mt-2">
        {items.map((item, index) => (
          <div key={index} className="border border-gray-200 rounded-lg bg-white">
            <div className="flex items-center gap-2 px-3 py-2">
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                className="flex-1 flex items-center gap-2 text-left text-sm min-w-0"
                aria-expanded={open === index}
              >
                {open === index ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                <span className="font-medium text-[#0B2545] shrink-0">
                  {field.itemLabel} {index + 1}
                </span>
                <span className="text-gray-500 truncate">{itemSummary(item, field.fields)}</span>
              </button>
              <button type="button" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Move up" className="p-1 text-gray-500 hover:text-[#0B2545] disabled:opacity-30">
                <ArrowUp className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => move(index, 1)} disabled={index === items.length - 1} aria-label="Move down" className="p-1 text-gray-500 hover:text-[#0B2545] disabled:opacity-30">
                <ArrowDown className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => remove(index)} aria-label={`Remove ${field.itemLabel} ${index + 1}`} className="p-1 text-gray-400 hover:text-red-600">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            {open === index && (
              <div className="border-t border-gray-100 p-4 space-y-4 bg-gray-50/50">
                {field.fields.map((sub) => (
                  <ScalarInput
                    key={sub.name}
                    field={sub}
                    value={item[sub.name]}
                    idPrefix={`${field.name}-${index}`}
                    onChange={(v) => update(index, { ...item, [sub.name]: v })}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={add}
        disabled={items.length >= max}
        className="mt-3 flex items-center gap-1 px-3 py-1.5 border border-dashed border-[#D4A34A] text-[#D4A34A] rounded-lg text-sm hover:bg-[#D4A34A]/5 disabled:opacity-40"
      >
        <Plus className="w-4 h-4" /> Add {field.itemLabel.toLowerCase()}
      </button>
    </div>
  );
}

/** Renders the whole form of a section from its field definitions. */
export function SectionForm({
  fields,
  values,
  onChange,
}: {
  fields: Field[];
  values: Values;
  onChange: (next: Values) => void;
}) {
  return (
    <div className="space-y-6">
      {fields.map((field) =>
        field.type === "list" ? (
          <ListInput
            key={field.name}
            field={field}
            value={values[field.name]}
            onChange={(v) => onChange({ ...values, [field.name]: v })}
          />
        ) : (
          <ScalarInput
            key={field.name}
            field={field}
            value={values[field.name]}
            idPrefix="section"
            onChange={(v) => onChange({ ...values, [field.name]: v })}
          />
        ),
      )}
    </div>
  );
}
