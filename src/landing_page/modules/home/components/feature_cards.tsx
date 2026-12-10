import { Link } from "react-router-dom";
import { CmsIcon } from "../../../../cms/icons";
import type { FeaturesContent } from "../../../../cms/types";

// Alternate the gold and navy styles of the original design.
const STYLES = [
  "text-[#D4A34A] bg-[#F4E0E1]",
  "text-[#0B2545] bg-[#E6E9EE]",
];

export default function FeatureCards({ content }: { content: FeaturesContent }) {
  const items = content.items ?? [];
  if (items.length === 0) return null;

  return (
    <div className="py-16 bg-[#f7f7fb]">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 px-6">
        {items.map((item, i) => {
          const card = (
            <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition h-full">
              <div className="flex mb-3">
                <span className={`rounded-md p-3 ${STYLES[i % 2]}`}>
                  <CmsIcon name={item.icon} className="w-[14px] h-[14px]" />
                </span>
              </div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{item.description}</p>
            </div>
          );
          return item.link ? (
            /^https?:\/\//i.test(item.link) ? (
              <a key={i} href={item.link} target="_blank" rel="noreferrer">{card}</a>
            ) : (
              <Link key={i} to={item.link}>{card}</Link>
            )
          ) : (
            <div key={i}>{card}</div>
          );
        })}
      </div>
    </div>
  );
}
