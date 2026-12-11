import { useLocation, useNavigate } from "react-router-dom";
import { navLinks as allNavLinks } from "../../lib/nav_links";
import { ChevronDown, Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useGetLayoutQuery } from "../../cms/api/cms.api";
import { isLinkVisible, scrollToHash } from "../../cms/nav";
import { getMediaUrl } from "../../utils/media";

type NavItem =
  | { name: string; path: string }
  | { name: string; dropdown: { name: string; path: string }[] };

const Header = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleMobile = () => setMobileOpen(!mobileOpen);

  const { data: layout } = useGetLayoutQuery();
  const header = layout?.header;
  const logoSrc = getMediaUrl(header?.logo) || "/images/logo.png";
  const showDonate = header ? header.showDonate && !!header.donateLabel : false;
  const donateLink = header?.donateLink || "/more#support-the-ministry";

  // Hide links to sections the admin has turned off.
  const navLinks = useMemo<NavItem[]>(
    () =>
      (allNavLinks as readonly NavItem[]).flatMap((link): NavItem[] => {
        if (!("dropdown" in link)) return isLinkVisible(link.path, layout?.nav) ? [link] : [];
        const dropdown = link.dropdown.filter((item) => isLinkVisible(item.path, layout?.nav));
        return dropdown.length ? [{ ...link, dropdown }] : [];
      }),
    [layout?.nav],
  );

  // Handle routes with hash scrolling logic
  const handleScrollNavigation = (path: string) => {
    if (/^https?:\/\//i.test(path)) {
      window.location.assign(path);
      return;
    }
    const [route, hash] = path.split("#");
    navigate(route || "/");
    scrollToHash(hash);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <figure
          onClick={() => navigate("/")}
          className="text-xl font-semibold cursor-pointer">
          <img src={logoSrc} alt={header?.logoAlt || "Church Logo"} className="h-12 w-auto" />
        </figure>

        {/* MOBILE TOGGLE */}
        <button className="lg:hidden text-[#0A2240]" onClick={toggleMobile}>
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center space-x-8 text-[15px] text-[#0A2240]">
          {navLinks.map((link) => {
            interface NavLink {
              name: string;
              path?: string;
              dropdown?: readonly DropdownItem[];
            }

            interface DropdownItem {
              name: string;
              path: string;
            }
            const getActiveClass = (link: NavLink): string => {
              if (link.path) {
                // Special case for HOME
                if (link.path === "/") {
                  return pathname === "/" ? "active" : "";
                }

                // Normal pages
                if (pathname.startsWith(link.path)) return "active";
              }

              if (link.dropdown) {
                const isActive = link.dropdown.some((item) =>
                  pathname.startsWith(item.path.split("#")[0])
                );
                return isActive ? "active" : "";
              }

              return "";
            };

            // DROPDOWN LINKS
            if ("dropdown" in link) {
              return (
                <div key={link.name} className="relative group">
                  <span
                    className={`flex items-center gap-1 cursor-pointer ${getActiveClass(link) ? "text-[#D4A95E] font-semibold" : ""
                      }`}
                  >
                    {link.name} <ChevronDown size={18} />
                  </span>

                  <div className="absolute hidden group-hover:block bg-white shadow-lg p-4 rounded-md w-48 z-20">
                    {link.dropdown.map((item) => (
                      <span
                        key={item.name}
                        className="block py-1 cursor-pointer"
                        onClick={() => handleScrollNavigation(item.path)}
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            }

            // NON-DROPDOWN LINKS → they must use scroll navigation too
            return (
              <span
                key={link.name}
                className={`cursor-pointer ${getActiveClass(link) ? "text-[#D4A95E] font-semibold" : ""
                  }`}
                onClick={() => handleScrollNavigation(link.path)}
              >
                {link.name}
              </span>
            );
          })}
        </nav>

        {/* DESKTOP ACTION BUTTONS */}
        <div className="hidden lg:flex items-center space-x-3">
          {showDonate && (
            <button
              onClick={() => handleScrollNavigation(donateLink)}
              className="px-4 py-2 border border-[#D4A95E] rounded-lg text-[#D4A95E] cursor-pointer hover:scale-105"
            >
              {header?.donateLabel}
            </button>
          )}
          {/* <button
            onClick={() =>
              handleScrollNavigation("/admission#online-application")
            }
            className="px-4 py-2 bg-[#D4A95E] rounded-lg text-white cursor-pointer"
          >
            Apply
          </button> */}
        </div>
      </div>

      {/* ======================================
                MOBILE MENU
      ======================================= */}
      <div
        className={`lg:hidden fixed top-0 left-0 h-full w-[75%] md:w-[50%] bg-white shadow-lg z-40 transform transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="p-6 text-[#0A2240] space-y-4">
          {navLinks.map((link) => {
            const isParentActive =
              "dropdown" in link &&
              link.dropdown.some((item) =>
                pathname.startsWith(item.path.split("#")[0])
              );

            // MOBILE DROPDOWN LINKS
            if ("dropdown" in link) {
              return (
                <div key={link.name}>
                  <button
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === link.name ? null : link.name
                      )
                    }
                    className={`w-full flex justify-between items-center py-2 ${isParentActive ? "text-[#D4A95E] font-semibold" : ""
                      }`}
                  >
                    {link.name}
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${openDropdown === link.name ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {openDropdown === link.name && (
                    <div className="ml-4 mt-2 space-y-2">
                      {link.dropdown.map((item) => (
                        <span
                          key={item.name}
                          className="block py-1 cursor-pointer"
                          onClick={() => {
                            handleScrollNavigation(item.path);
                            setMobileOpen(false);
                          }}
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            // MOBILE NON-DROPDOWN LINKS
            return (
              <span
                key={link.name}
                className="block py-2 cursor-pointer"
                onClick={() => {
                  handleScrollNavigation(link.path);
                  setMobileOpen(false);
                }}
              >
                {link.name}
              </span>
            );
          })}

          {/* MOBILE BUTTONS */}
          {showDonate && (
            <button
              onClick={() => {
                handleScrollNavigation(donateLink);
                setMobileOpen(false);
              }}
              className="w-full px-4 py-2 border border-[#D4A95E] rounded-lg text-[#D4A95E] cursor-pointer hover:scale-105"
            >
              {header?.donateLabel}
            </button>
          )}
          {/* <button
            onClick={() => {
              handleScrollNavigation("/admission#online-application");
              setMobileOpen(false);
            }}
            className="w-full px-4 py-2 bg-[#D4A95E] rounded-lg text-white cursor-pointer"
          >
            Apply
          </button> */}
        </div>
      </div>
    </header>
  );
};

export default Header;
