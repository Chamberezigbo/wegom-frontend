import { Mail, Phone } from "lucide-react";
import type { PrayerContent } from "../../../../cms/types";

const PrayerDepartment = ({ content }: { content: PrayerContent }) => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">\n            {content.heading}\n          </h2>
          <p className="text-gray-600 text-lg font-inter max-w-2xl mx-auto">\n            {content.text}\n          </p>
        </div>

        {/* Content */}
        <div className="bg-[#0B2545] rounded-2xl p-8 md:p-12 text-white text-center">
          <p className="text-lg leading-relaxed mb-6 text-gray-200 font-inter">\n            {content.body}\n          </p>

          {content.quote && (
            <div className="bg-white/10 border-l-4 border-[#D4A34A] p-4 rounded-r-lg max-w-xl mx-auto mb-8">
              <p className="italic font-medium text-white">{content.quote}</p>
              {content.quoteRef && <p className="text-gray-400 text-sm mt-1">— {content.quoteRef}</p>}
            </div>
          )}

          <p className="text-gray-200 text-lg font-inter mb-8">\n            {content.bodyTwo}\n          </p>

          {/* Contact */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 font-inter">
            {content.phone && (
              <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-[#D4A34A]" />
              <a href={`tel:${content.phone.replace(/\s+/g, "")}`} className="text-gray-200">{content.phone}</a>
            </div>
            )}
            {content.email && (
              <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#D4A34A]" />
              <a href={`mailto:${content.email}`} className="text-gray-200">{content.email}</a>
            </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrayerDepartment;
