import { Mail, Phone } from "lucide-react";
import { CmsIcon } from "../../../../cms/icons";
import type { PartnerContent } from "../../../../cms/types";


const PartnerWithUs = ({ content }: { content: PartnerContent }) => {
  const partnerOptions = content.items ?? [];
  return (
    <section className="py-20 px-4 bg-[#F6F7F9]">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">\n            {content.heading}\n          </h2>
          <p className="text-gray-600 text-lg font-inter max-w-3xl mx-auto">\n            {content.text}\n          </p>
        </div>

        {/* Partner Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {partnerOptions.map((option, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#D4A34A]/10 flex items-center justify-center mx-auto mb-4">
                <CmsIcon name={option.icon} className="w-6 h-6 text-[#D4A34A]" />
              </div>
              <h3 className="font-semibold text-lg text-[#0B2545] mb-2">
                {option.title}
              </h3>
              <p className="text-gray-500 text-sm font-inter">
                {option.description}
              </p>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="text-center font-inter">
          {content.contactText && <p className="text-gray-600 mb-2">{content.contactText}</p>}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {content.email && (
              <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#D4A34A]" />
              <a href={`mailto:${content.email}`} className="text-[#D4A34A] font-medium">{content.email}</a>
            </div>
            )}
            {content.phone && (
              <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-[#D4A34A]" />
              <a href={`tel:${content.phone.replace(/\s+/g, "")}`} className="text-[#D4A34A] font-medium">{content.phone}</a>
            </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerWithUs;
