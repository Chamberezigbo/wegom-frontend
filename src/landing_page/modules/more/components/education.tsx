import { Mail } from "lucide-react";
import { CmsIcon } from "../../../../cms/icons";
import type { EducationContent } from "../../../../cms/types";


const Education = ({ content }: { content: EducationContent }) => {
  const schools = content.items ?? [];
  return (
    <section className="py-20 px-4 bg-[#F6F7F9]">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            {content.heading}
          </h2>
          <p className="text-gray-600 text-lg font-inter max-w-3xl mx-auto">
            {content.text}
          </p>
        </div>

        {/* Schools */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {schools.map((school, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <div className="w-14 h-14 rounded-xl bg-[#D4A34A]/10 flex items-center justify-center mb-6">
                <CmsIcon name={school.icon} className="w-6 h-6 text-[#D4A34A]" />
              </div>

              <h3 className="text-2xl font-bold text-[#0B2545] mb-2">
                {school.name}
              </h3>

              {school.motto && (
                <p className="text-[#D4A34A] font-medium italic text-sm mb-4">
                  Motto: "{school.motto}"
                </p>
              )}

              <p className="text-gray-600 leading-relaxed font-inter mb-4">
                {school.description}
              </p>

              <p className="text-[#0B2545] font-medium text-sm mb-3">
                {school.note}
              </p>

              {school.email && (
                <div className="flex items-center gap-2 text-sm text-[#D4A34A]">
                <Mail className="w-4 h-4" />
                <span className="font-medium">{school.email}</span>
              </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
