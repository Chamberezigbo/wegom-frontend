import { Calendar, LayoutTemplate, Newspaper, type LucideIcon } from "lucide-react";
import { CiChat1 } from "react-icons/ci";

export const adminMenu = [
  { label: "Website Content", path: "/dashboard/content", icon: LayoutTemplate },
  { label: "News", path: "/dashboard/admin-news", icon: Newspaper },
  { label: "Events", path: "/dashboard/events",icon: Calendar },
  { label: "Testimonies", path: "/dashboard/testimonies", icon: CiChat1 },
];

export interface MenuItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export const userMenu: MenuItem[] = [
  { label: "News", path: "/dashboard/news", icon: Newspaper },
  { label: "Academic Calendar", path: "/dashboard/calendar", icon: Calendar },
];
