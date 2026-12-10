import { useEffect, useState } from "react";
import { Calendar, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { format } from "date-fns";
import { useGetNewsQuery } from "../../../../cms/api/cms.api";
import { usePageSection } from "../../../../cms/section_utils";
import type { NewsHeaderContent, NewsPost } from "../../../../cms/types";
import { getMediaUrl } from "../../../../utils/media";

const ITEMS_PER_PAGE = 6;

const getCategoryColor = (category: string | null) => {
  const colors: Record<string, string> = {
    Announcements: "bg-[#D4A34A2E] text-[#D4A34A]",
    News: "bg-[#D9D9D9] text-[#0B2545]",
    "Press Release": "bg-[#D9D9D9] text-[#0B2545]",
  };
  return (category && colors[category]) || "bg-gray-100 text-gray-800";
};

const formatDate = (iso: string) => format(new Date(iso), "MMM d, yyyy");

function NewsImage({ post, className }: { post: NewsPost; className: string }) {
  const [failed, setFailed] = useState(false);
  return post.imageUrl && !failed ? (
    <img src={getMediaUrl(post.imageUrl)} alt={post.title} className={className} onError={() => setFailed(true)} />
  ) : (
    <div className={`${className} bg-[#0B2545] flex items-center justify-center`}>
      <img src="/images/logo.png" alt="" className="h-16 opacity-60" />
    </div>
  );
}

/** Full post, opened from "Learn More". */
function NewsModal({ post, onClose }: { post: NewsPost; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <article
        className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={post.title}
      >
        <div className="relative">
          <NewsImage post={post} className="w-full h-64 object-cover" />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 bg-white/90 rounded-full p-2 hover:bg-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 md:p-8 font-inter">
          <div className="flex items-center gap-3 mb-3 text-sm text-gray-500">
            {post.category && (
              <span className={`px-3 py-1 rounded-md text-xs font-semibold ${getCategoryColor(post.category)}`}>
                {post.category}
              </span>
            )}
            <span className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              {formatDate(post.createdAt)}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{post.title}</h2>
          <div className="text-gray-700 leading-relaxed whitespace-pre-line">{post.body}</div>
        </div>
      </article>
    </div>
  );
}

const NewsUpdates = () => {
  const { content: header } = usePageSection<NewsHeaderContent>("news", "news.header");
  const { data: news, isLoading, isError } = useGetNewsQuery();
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [openPost, setOpenPost] = useState<NewsPost | null>(null);

  const filters = ["All", ...(header?.categories ?? []).map((c) => c.label)];
  const filteredNews = (news ?? []).filter(
    (item) => activeFilter === "All" || item.category === activeFilter,
  );

  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedNews = filteredNews.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 mt-10 md:mt-19">
      <div className="container mx-auto">
        {/* Header (the admin can turn it off) */}
        {header && (
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{header.heading}</h1>
            <p className="text-gray-600 font-inter">{header.text}</p>
          </div>
        )}

        {/* Filters */}
        {filters.length > 1 && (
          <div className="flex gap-1 mb-8 flex-wrap">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setCurrentPage(1);
                }}
                className={`px-6 py-2 rounded-md font-medium transition-all font-inter ${activeFilter === filter
                  ? "bg-[#D4A34A] text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
        )}

        {isLoading && <p className="text-center py-16 text-gray-500">Loading news...</p>}
        {isError && <p className="text-center py-16 text-red-500">Failed to load news. Please try again later.</p>}
        {!isLoading && !isError && filteredNews.length === 0 && (
          <p className="text-center py-16 text-gray-500">No news to show yet. Please check back soon.</p>
        )}

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {paginatedNews.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              {/* Image */}
              <div className="h-60 relative">
                <NewsImage post={item} className="w-full h-full object-cover" />
              </div>

              {/* Content */}
              <div className="p-6">
                {item.category && (
                  <span
                    className={`inline-block px-3 py-1 rounded-md text-xs font-semibold mb-3 font-inter ${getCategoryColor(item.category)}`}
                  >
                    {item.category}
                  </span>
                )}

                <div className="flex items-center text-sm text-gray-500 mb-3 font-inter">
                  <Calendar className="w-4 h-4 mr-2" />
                  {formatDate(item.createdAt)}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{item.title}</h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3 font-inter">
                  {item.summary || item.body}
                </p>

                <button
                  onClick={() => setOpenPost(item)}
                  className="flex items-center text-[#0B2545] font-semibold transition-colors font-inter cursor-pointer hover:text-[#D4A34A]"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-30">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-10 h-10 rounded-full font-medium transition-all font-inter ${currentPage === index + 1
                  ? "bg-[#D4A34A] text-white"
                  : "text-gray-700"
                  }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {openPost && <NewsModal post={openPost} onClose={() => setOpenPost(null)} />}
    </div>
  );
};

export default NewsUpdates;
