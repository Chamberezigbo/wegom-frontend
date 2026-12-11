import { BookOpen } from "lucide-react";
import type { BeliefsContent } from "../../../../cms/types";

const OurBeliefs = ({ content }: { content: BeliefsContent }) => {
  const beliefs = content.items ?? [];
  return (
    <section className="bg-[#F6F7F9] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {content.heading}
          </h2>
          <p className="text-gray-600 text-lg font-inter max-w-3xl mx-auto">
            {content.text}
          </p>
        </div>

        {/* Beliefs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {beliefs.map((belief, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#D4A34A]/10 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-[#D4A34A]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#0B2545] mb-2">
                    {belief.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-2">
                    {belief.description}
                  </p>
                  {belief.verse && (
                    <p className="text-[#D4A34A] text-xs font-medium italic">
                      ({belief.verse})
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurBeliefs;
