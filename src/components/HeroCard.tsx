"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";

const copy = {
  en: {
    phrases: [
      "Fully furnished rooms.",
      "Flexible stays.",
      "No stress.",
    ],
    headlineLine1: "Your home away",
    headlineLine2: "from home",
    viewRooms: "View Rooms →",
    forOwners: "For Owners →",
  },
  es: {
    phrases: [
      "Habitaciones totalmente amuebladas.",
      "Estancias flexibles.",
      "Sin complicaciones.",
    ],
    headlineLine1: "Tu hogar lejos",
    headlineLine2: "de casa",
    viewRooms: "Ver Habitaciones →",
    forOwners: "Para Propietarios →",
  },
  nl: {
    phrases: [
      "Volledig ingerichte kamers.",
      "Flexibel verblijf.",
      "Geen gedoe.",
    ],
    headlineLine1: "Je thuis ver",
    headlineLine2: "van huis",
    viewRooms: "Bekijk Kamers →",
    forOwners: "Voor Eigenaren →",
  },
} as const;

export default function HeroCard() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const phrases = t.phrases;
  const [phraseIndex, setPhraseIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const opacity = Math.max(0, 1 - scrollY / (vh * 0.45));
      if (cardRef.current) {
        cardRef.current.style.opacity = String(opacity);
        cardRef.current.style.transform = `translateY(${scrollY * 0.12}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative z-10 text-center px-6 w-full"
      style={{ transition: "none" }}
    >
      <div
        className="inline-block bg-[#f2ecdc] px-10 py-14 md:px-20 md:py-16 max-w-3xl w-full"
        style={{ boxShadow: "0 24px 72px rgba(0,0,0,0.22)", borderRadius: "4px" }}
      >
        {/* Static headline — all caps */}
        <h1 className="text-display-xl text-[#24262B] mb-6 leading-[1.02] uppercase tracking-tight">
          {t.headlineLine1}<br />{t.headlineLine2}
        </h1>

        {/* Animated rotating phrase */}
        <div className="h-8 flex items-center justify-center overflow-hidden mb-10">
          {phrases.map((phrase, i) => (
            <p
              key={phrase}
              className="absolute text-base font-medium tracking-wide"
              style={{
                color: "#394b33",
                opacity: i === phraseIndex ? 1 : 0,
                transform: i === phraseIndex ? "translateY(0)" : "translateY(10px)",
                transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
                pointerEvents: "none",
                userSelect: "none",
              }}
            >
              {phrase}
            </p>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="https://www.airbnb.com/users/profile/1483367651286389333?previous_page_name=PdpHomeMarketplace" target="_blank" rel="noopener noreferrer" className="btn-primary">
            {t.viewRooms}
          </a>
          <Link
            href="/for-owners"
            className="text-xs font-medium tracking-widest uppercase transition-all duration-300 flex items-center gap-2 hover:gap-4"
            style={{ color: "#5C3A28" }}
          >
            {t.forOwners}
          </Link>
        </div>
      </div>
    </div>
  );
}
