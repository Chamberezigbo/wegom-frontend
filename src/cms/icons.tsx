import { Star } from "lucide-react";
import { BookIcon, CertIcon, UserIcon } from "../assets/icons/svg_icons";
import { ICONS } from "./icon_registry";

/** The large gold icons of the home page statistics. */
const STAT_ICONS: Record<string, React.FC> = {
  students: UserIcon,
  book: BookIcon,
  certificate: CertIcon,
};

export function CmsIcon({ name, className }: { name?: string; className?: string }) {
  if (name && STAT_ICONS[name]) {
    const Stat = STAT_ICONS[name];
    return <Stat />;
  }
  const Icon = (name && ICONS[name]?.Icon) || Star;
  return <Icon className={className} />;
}
