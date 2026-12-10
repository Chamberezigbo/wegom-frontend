import Missions from "../components/missions";
import Education from "../components/education";
import PrayerDepartment from "../components/prayer_department";
import PartnerWithUs from "../components/partner_with_us";
import SupportMinistry from "../components/support_ministry";
import CommunityTestimonies from "../components/community_testimonies";
import MediaGallery from "../components/media_gallary";
import GetInTouch from "../components/get_in_touch";
import { PageSections, type SectionRegistry } from "../../../../cms/page_sections";

const registry: SectionRegistry = {
  "more.missions": Missions,
  "more.education": Education,
  "more.prayer": PrayerDepartment,
  "more.partner": PartnerWithUs,
  "more.support": SupportMinistry,
  "more.testimonies": CommunityTestimonies,
  "more.gallery": MediaGallery,
  "more.contact": GetInTouch,
};

const MoreView = () => {
  return (
    <section className="pt-10 md:pt-18">
      <PageSections page="more" registry={registry} />
    </section>
  );
};

export default MoreView;
