"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage, type Translation } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

const AIRBNB_URL =
  "https://www.airbnb.com/users/profile/1483367651286389333?previous_page_name=PdpHomeMarketplace";

const links: {
  href: string;
  labelKey: keyof Translation["nav"];
  external?: boolean;
}[] = [
  { href: "/", labelKey: "home" },
  { href: AIRBNB_URL, labelKey: "rooms", external: true },
  { href: "/for-owners", labelKey: "owners" },
  { href: "/#faq", labelKey: "faq" },
  { href: "/contact", labelKey: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const hasHero = pathname === "/" || pathname === "/for-owners";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // Smooth-scroll a hash target so its content sits centered in the viewport,
  // clamped so the heading never hides under the fixed navbar on short screens.
  const NAV_OFFSET = 96; // navbar height + breathing room

  const centerOnHash = (hash: string, behavior: ScrollBehavior = "smooth") => {
    const id = hash.replace(/^.*#/, "");
    const section = document.getElementById(id);
    if (!section) return;
    const content =
      section.querySelector<HTMLElement>("[data-faq-content]") ?? section;
    const absoluteTop = content.getBoundingClientRect().top + window.scrollY;
    const gap = Math.max(NAV_OFFSET, (window.innerHeight - content.offsetHeight) / 2);
    window.scrollTo({ top: Math.max(0, absoluteTop - gap), behavior });
  };

  // When arriving from another page (e.g. /#faq), center after layout settles.
  useEffect(() => {
    if (!window.location.hash) return;
    const id = window.location.hash;
    const raf = requestAnimationFrame(() => centerOnHash(id, "auto"));
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  const handleHashClick = (e: React.MouseEvent, href: string) => {
    if (!href.includes("#")) return;
    const [path, hash] = href.split("#");
    const targetPath = path || "/";
    if (pathname === targetPath) {
      e.preventDefault();
      setMenuOpen(false);
      centerOnHash(`#${hash}`);
      window.history.replaceState(null, "", href);
    }
  };

  const solid = scrolled || menuOpen || !hasHero;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{ background: solid ? "#f2ecdc" : "transparent" }}
    >
      <nav className="max-w-[1400px] mx-auto px-6 md:px-12 h-[76px] flex items-center justify-between">

        {/* Logo — bigger */}
        <Link
          href="/"
          className="logo text-2xl md:text-3xl transition-colors duration-300"
          style={{ color: solid ? "#394b33" : "#f2ecdc" }}
        >
          ALUGA
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => {
            const linkStyle = {
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase" as const,
              color: solid
                ? pathname === link.href ? "#24262B" : "#5C3A28"
                : pathname === link.href ? "#f2ecdc" : "rgba(242,236,220,0.65)",
            };
            const underline = (
              <span
                className="absolute -bottom-0.5 left-0 h-px bg-current transition-all duration-300"
                style={{ width: pathname === link.href ? "100%" : "0%" }}
              />
            );
            return (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative group transition-colors duration-300"
                    style={linkStyle}
                  >
                    {t.nav[link.labelKey]}
                    {underline}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    onClick={(e) => handleHashClick(e, link.href)}
                    className="relative group transition-colors duration-300"
                    style={linkStyle}
                  >
                    {t.nav[link.labelKey]}
                    {underline}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        {/* Language switcher + CTA pill */}
        <div className="hidden md:flex items-center gap-5">
          <LanguageSwitcher solid={solid} />
          <a
            href={AIRBNB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-[1.5px] rounded-full px-[1.4rem] py-2 text-[0.72rem] font-medium tracking-[0.08em] uppercase transition-all duration-300"
            style={
              solid
                ? {
                    color: "#394b33",
                    borderColor: "#394b33",
                  }
                : {
                    color: "#f2ecdc",
                    borderColor: "rgba(242,236,220,0.6)",
                  }
            }
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              if (solid) {
                el.style.background = "#394b33";
                el.style.color = "#f2ecdc";
              } else {
                el.style.background = "rgba(242,236,220,0.15)";
              }
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = "transparent";
              if (solid) {
                el.style.color = "#394b33";
              } else {
                el.style.color = "#f2ecdc";
              }
            }}
          >
            {t.cta.viewRooms}
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 transition-colors duration-300"
          style={{ color: solid ? "#24262B" : "#f2ecdc" }}
          aria-label={t.a11y.toggleMenu}
        >
          <span className={`block h-px w-6 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu — no separator, same bg */}
      <div
        className="md:hidden overflow-hidden transition-all duration-500"
        style={{
          background: "#f2ecdc",
          maxHeight: menuOpen ? "500px" : "0",
          opacity: menuOpen ? 1 : 0,
        }}
      >
        <ul className="px-6 py-8 flex flex-col gap-6">
          {links.map((link) => {
            const mobileStyle = {
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.15em",
              textTransform: "uppercase" as const,
              color: pathname === link.href ? "#24262B" : "#5C3A28",
            };
            return (
              <li key={link.href}>
                {link.external ? (
                  <a href={link.href} target="_blank" rel="noopener noreferrer" style={mobileStyle}>
                    {t.nav[link.labelKey]}
                  </a>
                ) : (
                  <Link href={link.href} onClick={(e) => handleHashClick(e, link.href)} style={mobileStyle}>
                    {t.nav[link.labelKey]}
                  </Link>
                )}
              </li>
            );
          })}
          <li className="pt-4 flex items-center justify-between" style={{ borderTop: "1px solid rgba(92,58,40,0.12)" }}>
            <a href={AIRBNB_URL} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs">
              {t.cta.viewRooms} →
            </a>
            <LanguageSwitcher solid />
          </li>
        </ul>
      </div>
    </header>
  );
}
