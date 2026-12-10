import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import NewsTickerCarousel from "../../../../general/ui/carousel";
import { useGetNewsQuery } from "../../../../cms/api/cms.api";
import type { NewsTickerContent } from "../../../../cms/types";

export default function NewsSection({ content }: { content: NewsTickerContent }) {
  const navigate = useNavigate();
  const { data: news } = useGetNewsQuery();

  const items = (news ?? []).slice(0, Math.max(1, content.count || 5)).map((n) => ({
    title: n.title,
    date: format(new Date(n.createdAt), "MMM d, yyyy"),
  }));
  // Nothing to show until news has been published.
  if (items.length === 0) return null;

  const seeAll = () => {
    navigate("/news-updates");
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="bg-[#0B2545] text-white py-6 px-6">
      <div className="bg-[#D4A34A] text-[#0B2545] py-1 rounded-md font-semibold md:hidden w-1/4 px-3">
        {content.label}
      </div>
      <div className="container mx-auto flex items-center justify-between gap-4">
        {/* Allow carousel to shrink and share space */}
        <div className="flex-1 min-w-0 flex gap-2 items-center">
          <div className="bg-[#D4A34A] text-[#0B2545] px-3 py-1 rounded-md font-semibold hidden md:block">
            {content.label}
          </div>
          <NewsTickerCarousel items={items} />
        </div>

        {/* Button stays on the right */}
        {content.buttonText && (
          <button
            onClick={seeAll}
            className="hover:text-yellow-400 transition text-sm md:flex items-center gap-1 whitespace-nowrap hidden"
          >
            {content.buttonText} <span>&rarr;</span>
          </button>
        )}
      </div>

      {content.buttonText && (
        <div className="md:hidden flex justify-center items-center mt-5">
          <button
            onClick={seeAll}
            className="hover:text-yellow-400 transition text-sm flex items-center gap-1 whitespace-nowrap"
          >
            {content.buttonText} <span>&rarr;</span>
          </button>
        </div>
      )}
    </div>
  );
}
