import ExcellenceSection from "../components/excellence_section";
import FeatureCards from "../components/feature_cards";
import { FeaturedPrograms } from "../components/featured_programs/featured_programs";
import HeroCarousel from "../components/hero_carousel";
import NewsSection from "../components/news_section";
import { StudentTestimonies } from "../components/students_testimonal.tsx/students_testimonal";
import { UpcomingEvents } from "../components/upcoming_events/upcoming_events";
import { PageSections, type SectionRegistry } from "../../../../cms/page_sections";

const registry: SectionRegistry = {
  "home.hero": HeroCarousel,
  "home.features": FeatureCards,
  "home.stats": ExcellenceSection,
  "home.news_ticker": NewsSection,
  "home.programs": FeaturedPrograms,
  "home.testimonials": StudentTestimonies,
  "home.events": UpcomingEvents,
};

const HomeView = () => {
  return (
    <section>
      <PageSections page="home" registry={registry} />
    </section>
  );
};

export default HomeView;
