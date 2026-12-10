import { LeadershipTeamCard } from "./leadership_cards";
import type { LeadershipContent } from "../../../../../cms/types";
import { getMediaUrl } from "../../../../../utils/media";

export const LeadershipTeam = ({ content }: { content: LeadershipContent }) => {
  const data = content.items ?? [];

  return (
    <section className="py-1 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 pt-5 mb-4">
            {content.heading}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg font-inter">
            {content.text}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {data.map((item, index) => (
            <LeadershipTeamCard
              key={index}
              title={item.name}
              subTitle={item.role}
              desc={item.description}
              image={getMediaUrl(item.image)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipTeam;
