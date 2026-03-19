import { useState, useRef, useEffect } from "react";
import { Search, User, ShoppingBag, ChevronDown, Menu, X } from "lucide-react";

interface SubLink {
  label: string;
  href: string;
}

interface MegaMenuData {
  collections: SubLink[];
  featured: {
    image: string;
    title: string;
    href: string;
  }[];
}

interface NavLink {
  label: string;
  boldPrefix?: string;
  href: string;
  mega?: MegaMenuData;
}

const navLinks: NavLink[] = [
  {
    label: "Arrivals",
    boldPrefix: "NEW",
    href: "/collections/new-collection",
    mega: {
      collections: [
        { label: "New Sarees", href: "/collections/new-sarees" },
        { label: "New Blouses", href: "/collections/new-blouses" },
        { label: "New Suits", href: "/collections/new-suits" },
        { label: "New Jewellery", href: "/collections/new-jewellery" },
        { label: "New Accessories", href: "/collections/new-accessories" },
      ],
      featured: [
        {
          image: "/images/mega-1.jpg",
          title: "Spring Collection",
          href: "/collections/new-collection",
        },
        {
          image: "/images/mega-2.jpg",
          title: "Editor's Picks",
          href: "/collections/editors-picks",
        },
      ],
    },
  },
  {
    label: "Sarees",
    href: "/collections/all-sarees",
    mega: {
      collections: [
        { label: "Banarasi Sarees", href: "/collections/banarasi" },
        { label: "Silk Sarees", href: "/collections/silk" },
        { label: "Chiffon Sarees", href: "/collections/chiffon" },
        { label: "Georgette Sarees", href: "/collections/georgette" },
        { label: "Cotton Sarees", href: "/collections/cotton" },
        { label: "Organza Sarees", href: "/collections/organza" },
        { label: "Satin Sarees", href: "/collections/satin" },
        { label: "Tissue Sarees", href: "/collections/tissue" },
      ],
      featured: [
        {
          image: "/images/mega-3.jpg",
          title: "Festive Sarees",
          href: "/collections/festive-sarees",
        },
        {
          image: "/images/mega-4.jpg",
          title: "Wedding Collection",
          href: "/collections/wedding-sarees",
        },
      ],
    },
  },
  {
    label: "Blouses",
    href: "/collections/blouse",
    mega: {
      collections: [
        { label: "Ready to Wear", href: "/collections/readymade-blouse" },
        { label: "Designer Blouses", href: "/collections/designer-blouse" },
        { label: "Sequin Blouses", href: "/collections/sequin-blouse" },
        { label: "Embroidered", href: "/collections/embroidered-blouse" },
        { label: "Padded Blouses", href: "/collections/padded-blouse" },
      ],
      featured: [
        {
          image: "/images/mega-5.jpg",
          title: "Party Blouses",
          href: "/collections/party-blouse",
        },
        {
          image: "/images/mega-1.jpg",
          title: "Trending Now",
          href: "/collections/trending-blouse",
        },
      ],
    },
  },
  {
    label: "Suits",
    href: "/collections/all-suits",
    mega: {
      collections: [
        { label: "Kurta Sets", href: "/collections/kurta-sets" },
        { label: "Anarkali", href: "/collections/anarkali" },
        { label: "Straight Suits", href: "/collections/straight-suits" },
        { label: "Palazzo Sets", href: "/collections/palazzo-sets" },
        { label: "Co-ord Sets", href: "/collections/coord-sets" },
      ],
      featured: [
        {
          image: "/images/mega-2.jpg",
          title: "Summer Suits",
          href: "/collections/summer-suits",
        },
        {
          image: "/images/mega-3.jpg",
          title: "Office Wear",
          href: "/collections/office-suits",
        },
      ],
    },
  },
  {
    label: "Accessories",
    href: "/collections/accessories",
    mega: {
      collections: [
        { label: "Clutches & Bags", href: "/collections/bags" },
        { label: "Dupattas", href: "/collections/dupattas" },
        { label: "Hair Accessories", href: "/collections/hair" },
        { label: "Jewellery", href: "/collections/jewellery" },
        { label: "Footwear", href: "/collections/footwear" },
      ],
      featured: [
        {
          image: "/images/mega-4.jpg",
          title: "Statement Pieces",
          href: "/collections/statement-accessories",
        },
        {
          image: "/images/mega-5.jpg",
          title: "Wedding Essentials",
          href: "/collections/wedding-accessories",
        },
      ],
    },
  },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (key: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMega(key);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMega(null), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const navKey = (link: NavLink) =>
    link.boldPrefix ? `${link.boldPrefix} ${link.label}` : link.label;

  return (
    <>
      <nav
        className="sticky top-0 z-50"
        style={{
          backgroundColor: "#FAF0E6",
          fontFamily: "'DM Sans', sans-serif",
          borderBottom: "1px solid rgba(45, 45, 45, 0.12)",
        }}
      >
        <div
          className="flex items-center justify-between w-full"
          style={{ padding: "0 40px" }}
        >
          {/* Logo - left */}
          <a href="/" className="shrink-0 flex items-center">
            <img
              src="/logo.svg"
              alt="Reshmi Pallu – Fine Indian Sarees"
              style={{
                height: "auto",
                width: "clamp(80px, 8vw, 120px)",
                mixBlendMode: "multiply",
              }}
            />
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Navigation menu"
            className="lg:hidden ml-auto hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer p-0"
            style={{ color: "#2D2D2D" }}
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>

          {/* Desktop nav links - center */}
          <ul
            className="hidden lg:flex items-center justify-center"
            style={{ gap: "28px" }}
          >
            {navLinks.map((link) => {
              const key = navKey(link);
              return (
                <li
                  key={key}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(key)}
                  onMouseLeave={handleMouseLeave}
                >
                  <a
                    href={link.href}
                    className="group flex items-center gap-0.5 uppercase no-underline whitespace-nowrap"
                    style={{
                      fontSize: "11.5px",
                      letterSpacing: "0.5px",
                      lineHeight: "20px",
                      color: "#2D2D2D",
                      padding: "8px 0",
                    }}
                  >
                    <span className="relative">
                      {link.boldPrefix && (
                        <span className="font-bold">{link.boldPrefix} </span>
                      )}
                      <span className="font-normal">{link.label}</span>
                      <span
                        className="absolute left-0 -bottom-0.5 h-px transition-all duration-300"
                        style={{
                          width: activeMega === key ? "100%" : "0%",
                          backgroundColor: "#3B2A4A",
                        }}
                      />
                    </span>
                    {link.mega && (
                      <ChevronDown
                        size={11}
                        strokeWidth={2}
                        className="ml-0.5 opacity-70 transition-transform duration-200"
                        color="#2D2D2D"
                        style={{
                          transform:
                            activeMega === key
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                        }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Icons - right */}
          <div className="hidden lg:flex items-center gap-5">
            <button
              type="button"
              aria-label="Account"
              className="hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer p-0"
              style={{ color: "#2D2D2D" }}
            >
              <User size={21} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Search"
              className="hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer p-0"
              style={{ color: "#2D2D2D" }}
            >
              <Search size={21} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Shopping bag"
              className="hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer p-0"
              style={{ color: "#2D2D2D" }}
            >
              <ShoppingBag size={21} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        {navLinks.map((link) => {
          const key = navKey(link);
          if (!link.mega) return null;
          return (
            <div
              key={`mega-${key}`}
              className="absolute left-0 right-0 overflow-hidden transition-all duration-300 ease-in-out"
              style={{
                maxHeight: activeMega === key ? "460px" : "0px",
                opacity: activeMega === key ? 1 : 0,
                backgroundColor: "#FAF0E6",
                borderBottom:
                  activeMega === key
                    ? "1px solid rgba(45, 45, 45, 0.12)"
                    : "none",
                zIndex: 49,
              }}
              onMouseEnter={() => handleMouseEnter(key)}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className="mx-auto flex"
                style={{ maxWidth: "960px", padding: "32px 40px" }}
              >
                {/* Left: Collection Links */}
                <div
                  className="flex flex-col"
                  style={{ minWidth: "220px", paddingRight: "40px" }}
                >
                  <h3
                    className="uppercase"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "1.5px",
                      color: "#3B2A4A",
                      fontWeight: 600,
                      marginBottom: "16px",
                    }}
                  >
                    Collections
                  </h3>
                  <ul className="flex flex-col" style={{ gap: "10px" }}>
                    {link.mega.collections.map((sub) => (
                      <li key={sub.href}>
                        <a
                          href={sub.href}
                          className="no-underline hover:opacity-60 transition-opacity"
                          style={{
                            fontSize: "13.5px",
                            color: "#2D2D2D",
                            fontWeight: 400,
                          }}
                        >
                          {sub.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={link.href}
                    className="no-underline hover:opacity-60 transition-opacity uppercase"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "1.5px",
                      color: "#3B2A4A",
                      fontWeight: 600,
                      marginTop: "20px",
                      borderBottom: "1px solid #3B2A4A",
                      paddingBottom: "2px",
                      alignSelf: "flex-start",
                    }}
                  >
                    View All {link.label}
                  </a>
                </div>

                {/* Divider */}
                <div
                  style={{
                    width: "1px",
                    backgroundColor: "rgba(45, 45, 45, 0.1)",
                    alignSelf: "stretch",
                    marginRight: "40px",
                  }}
                />

                {/* Right: Featured Images */}
                <div className="flex flex-1" style={{ gap: "20px" }}>
                  {link.mega.featured.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="group flex-1 no-underline block overflow-hidden"
                    >
                      <div
                        className="relative overflow-hidden"
                        style={{
                          aspectRatio: "4 / 5",
                          borderRadius: "4px",
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        {/* Gradient overlay at bottom */}
                        <div
                          className="absolute bottom-0 left-0 right-0"
                          style={{
                            height: "50%",
                            background:
                              "linear-gradient(to top, rgba(0,0,0,0.45), transparent)",
                          }}
                        />
                        {/* Title on image */}
                        <div
                          className="absolute bottom-0 left-0 right-0"
                          style={{ padding: "16px" }}
                        >
                          <span
                            className="uppercase"
                            style={{
                              fontSize: "12px",
                              letterSpacing: "1.5px",
                              color: "#fff",
                              fontWeight: 500,
                            }}
                          >
                            {item.title}
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div
            className="absolute inset-0 bg-[#2D2D2D]/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            className="absolute left-0 top-0 bottom-0 w-[320px] overflow-y-auto"
            style={{ backgroundColor: "#FAF0E6" }}
          >
            <div
              className="flex items-center justify-between p-5 border-b"
              style={{ borderBottomColor: "rgba(45,45,45,0.1)" }}
            >
              <span
                style={{
                  fontSize: "14px",
                  color: "#3B2A4A",
                  fontWeight: 500,
                }}
              >
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-transparent border-none cursor-pointer p-0"
                style={{ color: "#2D2D2D" }}
              >
                <X size={20} />
              </button>
            </div>
            <ul className="flex flex-col py-4">
              {navLinks.map((link) => (
                <li key={navKey(link)}>
                  <a
                    href={link.href}
                    className="flex items-center justify-between px-5 py-3 uppercase no-underline hover:opacity-70 transition-opacity"
                    style={{
                      fontSize: "13px",
                      letterSpacing: "0.48px",
                      color: "#2D2D2D",
                    }}
                  >
                    <span>
                      {link.boldPrefix && (
                        <span className="font-bold">{link.boldPrefix} </span>
                      )}
                      {link.label}
                    </span>
                    {link.mega && <ChevronDown size={14} color="#2D2D2D" />}
                  </a>
                </li>
              ))}
            </ul>
            <div
              className="px-5 py-4 border-t"
              style={{ borderTopColor: "rgba(45,45,45,0.1)" }}
            >
              <a
                href="/account/login"
                className="flex items-center gap-2 no-underline hover:opacity-70 transition-opacity"
                style={{ fontSize: "13px", color: "#2D2D2D" }}
              >
                <User size={18} /> Login
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
