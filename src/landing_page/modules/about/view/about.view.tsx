import AboutHero from "../components/about_hero";
import OurBeliefs from "../components/about_us";
import OurActivities from "../components/what_drives_us";
import LeadershipTeam from "../components/leadership_team/leadership_team";
import { PageSections, type SectionRegistry } from "../../../../cms/page_sections";

const registry: SectionRegistry = {
  "about.who_we_are": AboutHero,
  "about.beliefs": OurBeliefs,
  "about.activities": OurActivities,
  "about.leadership": LeadershipTeam,
};

const AboutView = () => {
  return (
    <section>
      <PageSections page="about" registry={registry} />
    </section>
  );
};

export default AboutView;
