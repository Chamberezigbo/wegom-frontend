/**
 * Content shapes of the church website sections. They mirror the field
 * definitions in the backend (waggom-backend/src/cms/sectionSchemas.ts).
 */

export type CmsPage = "layout" | "home" | "about" | "more" | "news" | "events";

export interface PublicSection<T = unknown> {
  key: string;
  order: number;
  anchor: string | null;
  content: T;
}

export interface PageData {
  page: CmsPage;
  sections: PublicSection[];
}

export interface NavState {
  key: string;
  page: string;
  anchor: string;
  enabled: boolean;
}

export interface HeaderContent {
  logo: string;
  logoAlt: string;
  showDonate: boolean;
  donateLabel: string;
  donateLink: string;
}

export interface FooterContent {
  logo: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  links: { column: string; label: string; url: string }[];
  copyright: string;
}

export interface SeoContent {
  title: string;
  description: string;
  keywords: string;
  url: string;
  image: string;
}

export interface LayoutData {
  header?: HeaderContent;
  footer?: FooterContent;
  seo?: SeoContent;
  nav: NavState[];
  pages: Record<string, boolean>;
}

export interface Heading {
  heading: string;
  text: string;
}

export interface Quote {
  quote: string;
  quoteRef: string;
}

export interface IconItem {
  icon: string;
  title: string;
  description: string;
}

// ---------- Home ----------
export interface HeroContent {
  autoplaySeconds: number | null;
  slides: { image: string; title: string; subtitle: string; description: string }[];
}
export interface FeaturesContent {
  items: (IconItem & { link: string })[];
}
export interface StatsContent extends Heading {
  items: { icon: string; value: number; suffix: string; title: string; subtitle: string }[];
}
export interface NewsTickerContent {
  label: string;
  count: number | null;
  buttonText: string;
}
export interface ProgramsContent extends Heading {
  items: {
    image: string;
    title: string;
    description: string;
    duration: string;
    durationTwo: string;
    mode: string;
  }[];
}
export interface TestimonialsContent extends Heading {
  items: { text: string; name: string; role: string; image: string }[];
}
export interface EventsContent extends Heading {
  perPage: number | null;
  emptyText: string;
}

// ---------- About ----------
export interface WhoWeAreContent extends Quote {
  heading: string;
  body: string;
  buttonText: string;
  image1: string;
  image2: string;
  image3: string;
}
export interface BeliefsContent extends Heading {
  items: { title: string; description: string; verse: string }[];
}
export interface ActivitiesContent extends Heading {
  items: (IconItem & { schedule: string; time: string })[];
}
export interface LeadershipContent extends Heading {
  items: { image: string; name: string; role: string; description: string }[];
}

// ---------- More ----------
export interface MissionsContent extends Heading, Quote {
  body: string;
  items: IconItem[];
  contactText: string;
  email: string;
  phone: string;
}
export interface EducationContent extends Heading {
  items: {
    icon: string;
    name: string;
    motto: string;
    description: string;
    note: string;
    email: string;
  }[];
}
export interface PrayerContent extends Heading, Quote {
  body: string;
  bodyTwo: string;
  phone: string;
  email: string;
}
export interface PartnerContent extends Heading {
  items: IconItem[];
  contactText: string;
  email: string;
  phone: string;
}
export interface SupportContent extends Heading {
  categories: { label: string }[];
  amounts: { label: string }[];
  categoriesTitle?: string;
  amountTitle?: string;
  customAmountPlaceholder?: string;
  nameLabel?: string;
  namePlaceholder?: string;
  anonymousLabel?: string;
  noteLabel?: string;
  paymentTitle?: string;
  paymentMethods?: { label: string }[];
  instructions?: string;
}
export interface TestimoniesContent extends Heading {
  buttonText: string;
  emptyTitle: string;
  emptyText: string;
}
export interface GalleryContent {
  heading: string;
  images: { image: string; caption: string }[];
}
export interface ContactContent extends Heading {
  address: string;
  phone: string;
  email: string;
  mapLat: number | null;
  mapLng: number | null;
  mapZoom: number | null;
  linksHeading: string;
  links: { label: string; url: string }[];
}

// ---------- News / Events pages ----------
export interface NewsHeaderContent extends Heading {
  categories: { label: string }[];
}
export type EventsHeaderContent = Heading;

// ---------- News ----------
export interface NewsPost {
  id: string;
  title: string;
  summary: string | null;
  category: string | null;
  body: string;
  imageUrl: string | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

// ---------- Admin ----------
export type ScalarFieldType =
  | "text"
  | "textarea"
  | "image"
  | "url"
  | "icon"
  | "email"
  | "phone"
  | "number"
  | "boolean";

export interface ScalarField {
  name: string;
  label: string;
  type: ScalarFieldType;
  required?: boolean;
  help?: string;
}

export interface ListField {
  name: string;
  label: string;
  type: "list";
  itemLabel: string;
  fields: ScalarField[];
  max?: number;
  help?: string;
}

export type Field = ScalarField | ListField;

export interface SectionDef {
  key: string;
  page: CmsPage;
  label: string;
  anchor?: string;
  fixed?: boolean;
  fields: Field[];
}

export interface AdminSection {
  id: string;
  site: string;
  page: CmsPage;
  key: string;
  label: string;
  enabled: boolean;
  order: number;
  content: Record<string, unknown>;
  updatedAt: string;
}

export interface MediaAsset {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  alt: string | null;
  createdAt: string;
}
