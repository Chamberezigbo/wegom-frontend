import {
  Award,
  BookOpen,
  Calendar,
  Church,
  Clock,
  Globe,
  GraduationCap,
  HandHeart,
  Heart,
  Home,
  Mail,
  MapPin,
  Mic,
  Moon,
  Music,
  Phone,
  Sparkles,
  Star,
  Sun,
  User,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * Icons the admin can choose for list items (feature cards, activities,
 * missions highlights...). The stored value is the key.
 */
export const ICONS: Record<string, { label: string; Icon: LucideIcon }> = {
  "graduation-cap": { label: "Graduation cap", Icon: GraduationCap },
  "book-open": { label: "Open book", Icon: BookOpen },
  user: { label: "Person", Icon: User },
  users: { label: "People", Icon: Users },
  heart: { label: "Heart", Icon: Heart },
  "hand-heart": { label: "Giving hand", Icon: HandHeart },
  calendar: { label: "Calendar", Icon: Calendar },
  clock: { label: "Clock", Icon: Clock },
  moon: { label: "Moon", Icon: Moon },
  sun: { label: "Sun", Icon: Sun },
  music: { label: "Music", Icon: Music },
  mic: { label: "Microphone", Icon: Mic },
  globe: { label: "Globe", Icon: Globe },
  "map-pin": { label: "Map pin", Icon: MapPin },
  wrench: { label: "Wrench", Icon: Wrench },
  church: { label: "Church", Icon: Church },
  home: { label: "House", Icon: Home },
  star: { label: "Star", Icon: Star },
  sparkles: { label: "Sparkles", Icon: Sparkles },
  award: { label: "Award", Icon: Award },
  mail: { label: "Mail", Icon: Mail },
  phone: { label: "Phone", Icon: Phone },
};

export const ICON_OPTIONS = [
  ...Object.entries(ICONS).map(([value, { label }]) => ({ value, label })),
  { value: "students", label: "Students (statistics)" },
  { value: "book", label: "Book (statistics)" },
  { value: "certificate", label: "Certificate (statistics)" },
];

