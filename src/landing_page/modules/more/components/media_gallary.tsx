import type { GalleryContent } from "../../../../cms/types";
import { getMediaUrl } from "../../../../utils/media";

const MediaGallery = ({ content }: { content: GalleryContent }) => {
  const images = content.images ?? [];
  if (images.length === 0) return null;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6">
          {content.heading}
        </h2>

        {/* Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {images.map((item, index) => (
            <figure key={index} className="w-full h-40 rounded-lg overflow-hidden shadow relative">
              <img
                src={getMediaUrl(item.image)}
                alt={item.caption || "Gallery item"}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {item.caption && (
                <figcaption className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-xs px-2 py-1">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MediaGallery;
