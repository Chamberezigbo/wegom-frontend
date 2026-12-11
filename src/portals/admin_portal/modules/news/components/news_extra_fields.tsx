import { ScalarInput } from "../../content/components/fields";

/** Image and "published" controls shared by the create and edit news forms. */
export function NewsExtraFields({
  imageUrl,
  published,
  onChange,
}: {
  imageUrl: string;
  published: boolean;
  onChange: (patch: { imageUrl?: string; published?: boolean }) => void;
}) {
  return (
    <>
      <ScalarInput
        field={{ name: "imageUrl", label: "Image (optional)", type: "image" }}
        value={imageUrl}
        idPrefix="news"
        onChange={(v) => onChange({ imageUrl: String(v ?? "") })}
      />
      <div>
        <ScalarInput
          field={{ name: "published", label: "Publish on the website now", type: "boolean" }}
          value={published}
          idPrefix="news"
          onChange={(v) => onChange({ published: v === true })}
        />
        <p className="text-xs text-gray-500 mt-1 ml-6">Untick to save as a draft that visitors cannot see.</p>
      </div>
    </>
  );
}
