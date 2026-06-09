"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

const AIRBNB_URL =
  "https://www.airbnb.com/users/profile/1483367651286389333?previous_page_name=PdpHomeMarketplace";

const copy = {
  en: {
    description: "Fully furnished rooms in Barcelona. Flexible stays for digital nomads, students and professionals.",
    navigate: "Navigate",
    home: "Home",
    rooms: "Rooms",
    forOwners: "For Owners",
    faq: "FAQ",
    contact: "Contact",
    contactLabel: "Contact",
    allRightsReserved: "All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
  },
  es: {
    description: "Habitaciones completamente amuebladas en Barcelona. Estancias flexibles para nómadas digitales, estudiantes y profesionales.",
    navigate: "Navegar",
    home: "Inicio",
    rooms: "Habitaciones",
    forOwners: "Para Propietarios",
    faq: "FAQ",
    contact: "Contacto",
    contactLabel: "Contacto",
    allRightsReserved: "Todos los derechos reservados.",
    privacy: "Privacidad",
    terms: "Términos",
  },
  nl: {
    description: "Volledig ingerichte kamers in Barcelona. Flexibel verblijf voor digitale nomaden, studenten en professionals.",
    navigate: "Navigeren",
    home: "Home",
    rooms: "Kamers",
    forOwners: "Voor Eigenaren",
    faq: "FAQ",
    contact: "Contact",
    contactLabel: "Contact",
    allRightsReserved: "Alle rechten voorbehouden.",
    privacy: "Privacy",
    terms: "Voorwaarden",
  },
} as const;

export default function Footer() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <footer style={{ background: "#394b33", color: "#f2ecdc" }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 pb-16"
             style={{ borderBottom: "1px solid rgba(242,236,220,0.1)" }}>

          {/* Brand */}
          <div className="md:max-w-sm">
            <p className="logo text-3xl mb-6" style={{ color: "#f2ecdc" }}>ALUGA</p>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(242,236,220,0.5)" }}>
              {t.description}
            </p>
            <p className="text-xs mt-6 tracking-wider uppercase" style={{ color: "rgba(242,236,220,0.3)" }}>
              Barcelona · Valencia · Malaga
            </p>
          </div>

          {/* Navigation */}
          <div className="md:flex-1 md:max-w-xl md:px-8">
            <p className="section-label mb-6" style={{ color: "rgba(242,236,220,0.4)" }}>{t.navigate}</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {[
                { href: "/", label: t.home },
                { href: AIRBNB_URL, label: t.rooms, external: true },
                { href: "/for-owners", label: t.forOwners },
                { href: "/#faq", label: t.faq },
                { href: "/contact", label: t.contact },
              ].map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm transition-colors duration-200 hover:text-[#f2ecdc]"
                      style={{ color: "rgba(242,236,220,0.5)" }}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200 hover:text-[#f2ecdc]"
                      style={{ color: "rgba(242,236,220,0.5)" }}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:text-right">
            <p className="section-label mb-6" style={{ color: "rgba(242,236,220,0.4)" }}>{t.contactLabel}</p>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:contact@alugahomes.com"
                  className="text-sm transition-colors duration-200 hover:text-[#f2ecdc]"
                  style={{ color: "rgba(242,236,220,0.5)" }}
                >
                  contact@alugahomes.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "rgba(242,236,220,0.25)" }}>
            © {new Date().getFullYear()} ALUGA Homes. {t.allRightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
}
