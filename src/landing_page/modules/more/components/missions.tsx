import { CmsIcon } from "../../../../cms/icons";
import { paragraphs } from "../../../../cms/section_utils";
import type { MissionsContent } from "../../../../cms/types";

const Missions = ({ content }: { content: MissionsContent }) => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            {content.heading}
          </h2>
          {content.quote && (
            <div className="bg-[#0B2545]/5 border-l-4 border-[#D4A34A] p-4 rounded-r-lg max-w-2xl mx-auto mb-6">
              <p className="text-[#0B2545] italic font-medium">{content.quote}</p>
              {content.quoteRef && <p className="text-gray-500 text-sm mt-1">— {content.quoteRef}</p>}
            </div>
          )}
          <p className="text-gray-600 text-lg font-inter max-w-3xl mx-auto leading-relaxed">
            {content.text}
          </p>
        </div>

        {/* Mission Description */}
        {paragraphs(content.body).length > 0 && (
          <div className="bg-[#F6F7F9] rounded-2xl p-8 md:p-12 mb-12 space-y-6">
            {paragraphs(content.body).map((p, i) => (
              <p key={i} className="text-gray-700 text-lg leading-relaxed font-inter">
                {p}
              </p>
            ))}
          </div>
        )}

        {/* Mission Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(content.items ?? []).map((item, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-lg bg-[#D4A34A]/10 flex items-center justify-center mb-4">
                <CmsIcon name={item.icon} className="w-6 h-6 text-[#D4A34A]" />
              </div>
              <h3 className="font-semibold text-lg text-[#0B2545] mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Contact for Missions */}
        {(content.email || content.phone) && (
          <div className="mt-12 text-center font-inter">
            <p className="text-gray-600">
              {content.contactText}{" "}
              {content.email && <a href={`mailto:${content.email}`} className="text-[#D4A34A] font-medium">{content.email}</a>}
              {content.email && content.phone && " | "}
              {content.phone && <a href={`tel:${content.phone.replace(/\s+/g, "")}`} className="text-[#D4A34A] font-medium">{content.phone}</a>}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Missions;
