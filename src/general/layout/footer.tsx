import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useGetLayoutQuery } from "../../cms/api/cms.api";
import { isLinkVisible } from "../../cms/nav";
import { getMediaUrl } from "../../utils/media";

const Footer = () => {
  const { data: layout } = useGetLayoutQuery();
  const footer = layout?.footer;
  if (!footer) return <footer className="bg-[#0B2545] h-40" />;

  // Group links into columns, keeping the order the admin gave them.
  const columns: { title: string; links: { label: string; url: string }[] }[] = [];
  for (const link of footer.links ?? []) {
    if (link.url && !isLinkVisible(link.url, layout?.nav)) continue;
    let column = columns.find((c) => c.title === link.column);
    if (!column) {
      column = { title: link.column, links: [] };
      columns.push(column);
    }
    column.links.push(link);
  }

  return (
    <footer className="bg-[#0B2545] text-white pt-12 pb-6">
      <div className="container mx-auto px-6 grid md:grid-cols-5 gap-10">
        {/* LOGO + CONTACT */}
        <div>
          <figure className="font-bold text-xl">
            <img src={getMediaUrl(footer.logo) || "/images/logo.png"} alt="Church logo" className="h-12 w-auto" />
          </figure>
          {footer.tagline && (
            <p className="text-sm mt-3 leading-relaxed text-gray-400 font-inter">{footer.tagline}</p>
          )}

          <div className="mt-4 space-y-4 text-sm font-inter">
            {footer.address && (
              <p className="flex items-start gap-3 text-gray-400">
                <MapPin size={22} className="text-[#D4A34A] shrink-0" />
                <span className="whitespace-pre-line">{footer.address}</span>
              </p>
            )}
            {footer.phone && (
              <p className="flex items-center gap-3 text-gray-400">
                <Phone size={18} className="text-[#D4A34A] shrink-0" />
                <a href={`tel:${footer.phone.replace(/\s+/g, "")}`}>{footer.phone}</a>
              </p>
            )}
            {footer.email && (
              <p className="flex items-center gap-3 text-gray-400 break-all">
                <Mail size={18} className="text-[#D4A34A] shrink-0" />
                <a href={`mailto:${footer.email}`}>{footer.email}</a>
              </p>
            )}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="font-semibold text-xl mb-3">{column.title}</h3>
            <ul className="space-y-2 text-sm text-gray-400 font-inter">
              {column.links.map((link, i) => (
                <li key={`${link.label}-${i}`}>
                  {!link.url ? (
                    link.label
                  ) : /^https?:\/\//i.test(link.url) ? (
                    <a href={link.url} target="_blank" rel="noreferrer" className="hover:text-white">
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.url} className="hover:text-white">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="container mx-auto px-6 mt-10 border-t border-gray-600 pt-6" />

      {/* Bottom */}
      <div className="container mx-auto px-6 mt-10 text-sm text-gray-400 flex flex-wrap justify-between font-inter">
        <p>
          {new Date().getFullYear()} {footer.copyright}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
