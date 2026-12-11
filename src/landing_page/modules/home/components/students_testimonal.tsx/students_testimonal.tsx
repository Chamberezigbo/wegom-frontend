import { useState, useEffect } from "react";
import { TestimonyCard } from "./testimonal_cards";
import type { TestimonialsContent } from "../../../../../cms/types";
import { getMediaUrl } from "../../../../../utils/media";

export const StudentTestimonies = ({ content }: { content: TestimonialsContent }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonies = content.items ?? [];

  // Auto slide
  useEffect(() => {
    if (testimonies.length < 2) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === testimonies.length - 1 ? 0 : prev + 1
      );
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, [testimonies.length]);

  if (testimonies.length === 0) return null;
  const current = testimonies[currentIndex % testimonies.length];

  return (
    <section className="py-20 bg-[#0B2545] px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            {content.heading}
          </h2>
          <p className="text-gray-400">
            {content.text}
          </p>
        </div>

        <div className="mb-8">
          <TestimonyCard
            text={current.text}
            name={current.name}
            degree={current.role}
            image={getMediaUrl(current.image)}
          />
        </div>

        <div className="flex justify-center items-center gap-2">
          {testimonies.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                currentIndex % testimonies.length === index
                  ? "w-12 bg-yellow-500"
                  : "w-2 bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentTestimonies;
