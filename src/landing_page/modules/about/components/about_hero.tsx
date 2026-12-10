import { ArrowRight } from "lucide-react";
import type { WhoWeAreContent } from "../../../../cms/types";
import { paragraphs } from "../../../../cms/section_utils";
import { scrollToHash } from "../../../../cms/nav";
import { getMediaUrl } from "../../../../utils/media";
import { CircleIcon } from "../../../../assets/icons/svg_icons";
import { GoArrowDownRight } from "react-icons/go";
import { IoStarSharp } from "react-icons/io5";

const AboutHero = ({ content }: { content: WhoWeAreContent }) => {
  return (
    <section className="py-24 px-6 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        {/* LEFT */}
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-[#0B2545] leading-tight">
            {content.heading}
          </h1>

          {paragraphs(content.body).map((p, i) => (
            <p key={i} className="text-lg text-gray-600 leading-relaxed w-[90%]">
              {p}
            </p>
          ))}

          {content.quote && (
            <div className="bg-[#0B2545]/5 border-l-4 border-[#D4A34A] p-4 rounded-r-lg">
              <p className="text-[#0B2545] italic font-medium">{content.quote}</p>
              {content.quoteRef && <p className="text-gray-500 text-sm mt-1">— {content.quoteRef}</p>}
            </div>
          )}

          {content.buttonText && (
            <button
              onClick={() => scrollToHash("our-beliefs", 0)}
              className="bg-[#D4A34A] hover:bg-[#c29344] text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 shadow-md transition"
            >
              {content.buttonText}
              <ArrowRight className="w-5" />
            </button>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex-1 relative h-[520px] hidden md:block">
          <div className="absolute top-10 left-0 w-70 h-[290px] rounded-3xl overflow-hidden">
            {content.image1 && <img src={getMediaUrl(content.image1)} alt="" className="w-full h-full object-cover" />}
          </div>

          <IoStarSharp className="absolute -left-12 top-72 text-[#D4A34A] w-7 h-7 fill-[#D4A34A]" />

          <div className="absolute top-2.5 right-73 w-[70px] h-[70px] bg-[#0B2545] rounded-full border-6 border-white flex items-center justify-center z-10">
            <GoArrowDownRight color="white" size={30} />
          </div>

          <div className="absolute top-30 right-6 w-70 h-[290px] rounded-3xl overflow-hidden">
            {content.image2 && <img src={getMediaUrl(content.image2)} alt="" className="w-full h-full object-cover" />}
          </div>

          <div className="absolute -bottom-12 -left-10 w-100 h-[220px] rounded-3xl overflow-hidden">
            {content.image3 && <img src={getMediaUrl(content.image3)} alt="" className="w-full h-full object-cover" />}
          </div>

          <div className="absolute top-83 right-25 -translate-x-1/2 bg-[#D4A34A] rounded-l-full rounded-tr-full w-[210px] h-25 flex items-center justify-center gap-1 px-2 border-16 border-white">
            <CircleIcon />
          </div>

          <IoStarSharp className="absolute bottom-[50px] right-42 text-[#D4A34A] w-8 h-8 fill-[#D4A34A]" />
          <div className="absolute bottom-2 right-[60px] w-5 h-5 bg-[#0B2545] rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
