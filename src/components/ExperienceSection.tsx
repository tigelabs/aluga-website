"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n";

const featureImages = [
  "/images/Funishe.png",
  "/images/Utilities.png",
  "/images/Good location.png",
  "/images/Flexible.png",
];

const copy = {
  en: {
    eyebrow: "The ALUGA experience",
    heading: "More than a room",
    features: [
      { label: "Furnished", description: "From day one: bed, bedding, desk, wardrobe, towels. Move in with a single bag." },
      { label: "Utilities", description: "Fast WiFi, electricity, water — all included. No setup, no bills." },
      { label: "Well Located", description: "Our apartments are spotted at the best locations in the city, very well connected to subways and bus stops." },
      { label: "Flexible", description: "From 31 days to several months. We adapt to your timeline, not the other way round." },
    ],
  },
  es: {
    eyebrow: "La experiencia ALUGA",
    heading: "Más que una habitación",
    features: [
      { label: "Amueblado", description: "Desde el primer día: cama, ropa de cama, escritorio, armario y toallas. Múdate con una sola maleta." },
      { label: "Suministros", description: "WiFi rápido, electricidad y agua: todo incluido. Sin instalaciones, sin facturas." },
      { label: "Bien Ubicado", description: "Nuestros apartamentos están en las mejores zonas de la ciudad, muy bien comunicados con metro y autobuses." },
      { label: "Flexible", description: "Desde 31 días hasta varios meses. Nos adaptamos a tus plazos, y no al revés." },
    ],
  },
  nl: {
    eyebrow: "De ALUGA-ervaring",
    heading: "Meer dan een kamer",
    features: [
      { label: "Ingericht", description: "Vanaf dag één: bed, beddengoed, bureau, kleerkast en handdoeken. Verhuizen met één tas volstaat." },
      { label: "Nutsvoorzieningen", description: "Snelle WiFi, elektriciteit en water — allemaal inbegrepen. Geen installatie, geen facturen." },
      { label: "Goed Gelegen", description: "Onze appartementen liggen op de beste locaties in de stad, vlot bereikbaar met metro en bus." },
      { label: "Flexibel", description: "Van 31 dagen tot meerdere maanden. Wij passen ons aan jouw planning aan, niet andersom." },
    ],
  },
} as const;

export default function ExperienceSection() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const features = t.features.map((f, i) => ({ ...f, image: featureImages[i] }));
  const [active, setActive] = useState(0);

  return (
    <section className="section-spacing bg-[#e8e0d0]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16 items-center">

          {/* Image — 2 of 5 cols on desktop (smaller) */}
          <div
            className="md:col-span-2 relative overflow-hidden"
            style={{
              aspectRatio: "4/5",
              borderRadius: "4px",
              border: "1px solid rgba(92,58,40,0.12)",
            }}
          >
            {features.map((f, i) => (
              <Image
                key={f.label}
                src={f.image}
                alt={f.label}
                fill
                className="object-cover"
                style={{
                  opacity: i === active ? 1 : 0,
                  transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            ))}
          </div>

          {/* Feature buttons — 3 of 5 cols on desktop */}
          <div className="md:col-span-3 md:pl-6">
            <p className="section-label mb-8">{t.eyebrow}</p>
            <h2 className="text-display-lg text-[#24262B] mb-10">{t.heading}</h2>
            <div className="flex flex-col gap-3">
              {features.map((f, i) => (
                <button
                  key={f.label}
                  onClick={() => setActive(i)}
                  className="text-left transition-all duration-300"
                  style={{
                    padding: "1rem 1.25rem",
                    background: i === active ? "#70645B" : "transparent",
                    border: `1px solid ${i === active ? "#70645B" : "rgba(92,58,40,0.2)"}`,
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  <span
                    className="block text-sm font-medium tracking-widest uppercase"
                    style={{ color: i === active ? "#f2ecdc" : "#5C3A28" }}
                  >
                    {f.label}
                  </span>
                  <span
                    className="block text-xs leading-relaxed mt-1.5 overflow-hidden"
                    style={{
                      color: "rgba(242,236,220,0.75)",
                      maxHeight: i === active ? "3rem" : "0",
                      opacity: i === active ? 1 : 0,
                      transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease",
                    }}
                  >
                    {f.description}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
