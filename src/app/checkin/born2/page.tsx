"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

const copy = {
  en: {
    pageLabel: "Check-in · Born 02",
    locationLabel: "El Born, Barcelona",
    heading: "Check-in instructions",
    subheading: "Everything you need for a smooth arrival",
    quickSummary: "Quick summary",
    labelAddress: "Address",
    labelCheckinTime: "Check-in time",
    checkinTime: "From 15:00",
    labelWifi: "WiFi",
    wifiValue: "In your Airbnb message",
    labelNeedHelp: "Need help?",
    whatsappUs: "WhatsApp us",
    openMaps: "Open in Google Maps →",
    codeLabel: "Code",
    houseRulesLabel: "House rules",
    houseRules: [
      "Keep noise levels low, especially late at night",
      "Respect shared spaces — kitchen, bathroom, hallway",
      "No parties or large gatherings",
      "Clean up after yourself in the kitchen",
      "No smoking inside the apartment",
    ],
    localGuideLabel: "Local guide",
    localGuideText: "Discover the best spots and restaurants in Barcelona.",
    localRecommendations: "Local recommendations →",
    needHelpHeading: "Need help?",
    needHelpText: "We're available. Message us and we'll reply fast.",
    contactWhatsapp: "Contact us on WhatsApp →",
    enjoyStay: "Enjoy your stay.",
    steps: [
      {
        title: "Arrival at the building",
        text: "Head to Av. Marquès de l'Argentera 13, 08003 Barcelona. It's the black door with windows — in the same building as Hostal Orleans. Located between Bank Sabadell and OKIO restaurant.",
        note: null,
      },
      {
        title: "Enter the building code",
        text: "You'll see a keypad on the left side of the door. Enter the code to unlock.",
        note: "You can also try just pushing the door — sometimes it's already open.",
      },
      {
        title: "Go up the stairs",
        text: "Once inside, go up the stairs.",
        note: null,
      },
      {
        title: "Go straight",
        text: "Enter the second hallway to the right.",
        note: null,
      },
      {
        title: "Through the gate",
        text: "Continue through the gate ahead.",
        note: null,
      },
      {
        title: "Up the stairs again",
        text: "Go up the stairs ahead.",
        note: null,
      },
      {
        title: "You made it",
        text: "It's the first door you see on the left.",
        note: null,
      },
      {
        title: "Open the apartment door",
        text: "Touch the button on the door handle and enter your code. Your code is in the Airbnb message.",
        note: "Your room code is in your Airbnb message thread.",
      },
      {
        title: "Find your bedroom",
        text: "Your room number is in the Airbnb message. Every room has a label on the door — make sure you enter the correct one.",
        note: null,
      },
    ],
  },
  es: {
    pageLabel: "Check-in · Born 02",
    locationLabel: "El Born, Barcelona",
    heading: "Instrucciones de check-in",
    subheading: "Todo lo que necesitas para llegar sin problemas",
    quickSummary: "Resumen rápido",
    labelAddress: "Dirección",
    labelCheckinTime: "Hora de check-in",
    checkinTime: "A partir de las 15:00",
    labelWifi: "WiFi",
    wifiValue: "En tu mensaje de Airbnb",
    labelNeedHelp: "¿Necesitas ayuda?",
    whatsappUs: "Escríbenos por WhatsApp",
    openMaps: "Abrir en Google Maps →",
    codeLabel: "Código",
    houseRulesLabel: "Normas de la casa",
    houseRules: [
      "Mantén un nivel de ruido bajo, especialmente por la noche",
      "Respeta los espacios comunes: cocina, baño y pasillo",
      "No se permiten fiestas ni reuniones numerosas",
      "Deja la cocina limpia después de usarla",
      "Prohibido fumar dentro del apartamento",
    ],
    localGuideLabel: "Guía local",
    localGuideText: "Descubre los mejores lugares y restaurantes de Barcelona.",
    localRecommendations: "Recomendaciones locales →",
    needHelpHeading: "¿Necesitas ayuda?",
    needHelpText: "Estamos disponibles. Escríbenos y te respondemos enseguida.",
    contactWhatsapp: "Contáctanos por WhatsApp →",
    enjoyStay: "Disfruta tu estancia.",
    steps: [
      {
        title: "Llegada al edificio",
        text: "Dirígete a Av. Marquès de l'Argentera 13, 08003 Barcelona. Es la puerta negra con ventanas — en el mismo edificio que Hostal Orleans. Situada entre Bank Sabadell y el restaurante OKIO.",
        note: null,
      },
      {
        title: "Introduce el código del edificio",
        text: "Verás un teclado numérico a la izquierda de la puerta. Introduce el código para abrir.",
        note: "También puedes intentar empujar la puerta directamente — a veces ya está abierta.",
      },
      {
        title: "Sube las escaleras",
        text: "Una vez dentro, sube las escaleras.",
        note: null,
      },
      {
        title: "Sigue recto",
        text: "Entra por el segundo pasillo a la derecha.",
        note: null,
      },
      {
        title: "Pasa la verja",
        text: "Continúa a través de la verja que hay delante.",
        note: null,
      },
      {
        title: "Sube las escaleras de nuevo",
        text: "Sube las escaleras que tienes delante.",
        note: null,
      },
      {
        title: "Ya has llegado",
        text: "Es la primera puerta que ves a la izquierda.",
        note: null,
      },
      {
        title: "Abre la puerta del apartamento",
        text: "Toca el botón del pomo de la puerta e introduce tu código. Tu código está en el mensaje de Airbnb.",
        note: "El código de tu habitación está en el hilo de mensajes de Airbnb.",
      },
      {
        title: "Encuentra tu habitación",
        text: "El número de tu habitación está en el mensaje de Airbnb. Cada habitación tiene una etiqueta en la puerta — asegúrate de entrar en la correcta.",
        note: null,
      },
    ],
  },
  nl: {
    pageLabel: "Check-in · Born 02",
    locationLabel: "El Born, Barcelona",
    heading: "Check-in instructies",
    subheading: "Alles wat je nodig hebt voor een vlotte aankomst",
    quickSummary: "Kort overzicht",
    labelAddress: "Adres",
    labelCheckinTime: "Check-in tijd",
    checkinTime: "Vanaf 15:00",
    labelWifi: "WiFi",
    wifiValue: "In je Airbnb-bericht",
    labelNeedHelp: "Hulp nodig?",
    whatsappUs: "Stuur ons een WhatsApp",
    openMaps: "Openen in Google Maps →",
    codeLabel: "Code",
    houseRulesLabel: "Huisregels",
    houseRules: [
      "Houd het rustig, zeker 's avonds laat",
      "Respecteer de gemeenschappelijke ruimtes — keuken, badkamer, gang",
      "Geen feestjes of grote groepen",
      "Ruim de keuken op na gebruik",
      "Niet roken binnen het appartement",
    ],
    localGuideLabel: "Lokale gids",
    localGuideText: "Ontdek de beste plekken en restaurants van Barcelona.",
    localRecommendations: "Lokale aanbevelingen →",
    needHelpHeading: "Hulp nodig?",
    needHelpText: "We zijn beschikbaar. Stuur ons een bericht en we antwoorden snel.",
    contactWhatsapp: "Contacteer ons via WhatsApp →",
    enjoyStay: "Geniet van je verblijf.",
    steps: [
      {
        title: "Aankomst bij het gebouw",
        text: "Ga naar Av. Marquès de l'Argentera 13, 08003 Barcelona. Het is de zwarte deur met ramen — in hetzelfde gebouw als Hostal Orleans. Gelegen tussen Bank Sabadell en restaurant OKIO.",
        note: null,
      },
      {
        title: "Voer de gebouwcode in",
        text: "Je ziet een cijfertoetsenbord aan de linkerkant van de deur. Voer de code in om te openen.",
        note: "Je kunt ook proberen de deur gewoon te duwen — soms staat hij al open.",
      },
      {
        title: "Ga de trap op",
        text: "Eenmaal binnen, ga de trap op.",
        note: null,
      },
      {
        title: "Ga rechtdoor",
        text: "Ga de tweede gang rechts in.",
        note: null,
      },
      {
        title: "Door het hek",
        text: "Ga door het hek voor je.",
        note: null,
      },
      {
        title: "Nog een trap op",
        text: "Ga de trap voor je op.",
        note: null,
      },
      {
        title: "Je bent er",
        text: "Het is de eerste deur die je links ziet.",
        note: null,
      },
      {
        title: "Open de appartementsdeur",
        text: "Raak de knop op de deurklink aan en voer je code in. Je code staat in het Airbnb-bericht.",
        note: "De code van je kamer staat in je Airbnb-berichtenthread.",
      },
      {
        title: "Zoek je slaapkamer",
        text: "Je kamernummer staat in het Airbnb-bericht. Elke kamer heeft een label op de deur — zorg ervoor dat je de juiste binnenloopt.",
        note: null,
      },
    ],
  },
} as const;

const stepMeta = [
  { n: "01", image: "/images/checkin/born2/CI1.png", mapUrl: "https://maps.app.goo.gl/99Jp9z2WaBAjkzom6", code: undefined },
  { n: "02", image: "/images/checkin/born2/CI2.png", mapUrl: undefined, code: "5555#" },
  { n: "03", image: "/images/checkin/born2/CI3.png", mapUrl: undefined, code: undefined },
  { n: "04", image: "/images/checkin/born2/CI4.png", mapUrl: undefined, code: undefined },
  { n: "05", image: "/images/checkin/born2/CIGATE.webp", mapUrl: undefined, code: undefined },
  { n: "06", image: "/images/checkin/born2/CI5.webp", mapUrl: undefined, code: undefined },
  { n: "07", image: "/images/checkin/born2/CI6.webp", mapUrl: undefined, code: undefined },
  { n: "08", image: "/images/checkin/born2/CI7.webp", mapUrl: undefined, code: undefined },
  { n: "09", image: "/images/checkin/born2/CI8.webp", mapUrl: undefined, code: undefined },
];

export default function CheckinBorn2Page() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <main className="min-h-screen bg-[#f2ecdc]">
      <div className="bg-[#394b33] px-5 py-4 flex items-center justify-between">
        <Link href="/" className="logo text-lg" style={{ color: "#f2ecdc" }}>ALUGA</Link>
        <p className="section-label" style={{ color: "rgba(242,236,220,0.5)" }}>{t.pageLabel}</p>
      </div>

      <div className="max-w-2xl mx-auto px-5 py-10 md:py-16">
        <div className="mb-10">
          <p className="section-label mb-3" style={{ color: "#394b33" }}>{t.locationLabel}</p>
          <h1 className="text-display-md text-[#24262B] mb-3">{t.heading}</h1>
          <p className="text-[#5C3A28] text-base">{t.subheading}</p>
        </div>

        <div className="p-7 mb-12" style={{ background: "#394b33" }}>
          <p className="section-label text-[#f2ecdc]/40 mb-5">{t.quickSummary}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <InfoRow label={t.labelAddress}>
              <a href="https://maps.app.goo.gl/99Jp9z2WaBAjkzom6" target="_blank" rel="noopener noreferrer"
                 className="text-sm underline underline-offset-2" style={{ color: "rgba(242,236,220,0.7)" }}>
                Av. Marquès de l&apos;Argentera 13,<br />08003 Barcelona
              </a>
            </InfoRow>
            <InfoRow label={t.labelCheckinTime}>
              <p className="text-sm text-[#f2ecdc]">{t.checkinTime}</p>
            </InfoRow>
            <InfoRow label={t.labelWifi}>
              <p className="text-sm text-[#f2ecdc]">{t.wifiValue}</p>
            </InfoRow>
            <InfoRow label={t.labelNeedHelp}>
              <a href="https://wa.me/34611483131" target="_blank" rel="noopener noreferrer"
                 className="text-sm underline underline-offset-2" style={{ color: "rgba(242,236,220,0.7)" }}>
                {t.whatsappUs}
              </a>
            </InfoRow>
          </div>
        </div>

        <div className="space-y-10 mb-16">
          {stepMeta.map((meta, i) => {
            const step = t.steps[i];
            return (
              <div key={meta.n} className="pt-8" style={{ borderTop: "1px solid rgba(92,58,40,0.15)" }}>
                <div className="flex items-start gap-4 mb-5">
                  <span className="text-5xl leading-none select-none flex-shrink-0 w-14 tracking-tight"
                        style={{ fontFamily: "'Chillax', sans-serif", fontWeight: 700, color: "rgba(92,58,40,0.15)" }}>
                    {meta.n}
                  </span>
                  <div className="flex-1">
                    <h2 className="text-2xl font-medium text-[#24262B] mb-2 tracking-tight">{step.title}</h2>
                    <p className="text-sm text-[#5C3A28] leading-relaxed">{step.text}</p>
                    {meta.mapUrl && (
                      <a href={meta.mapUrl} target="_blank" rel="noopener noreferrer"
                         className="inline-flex items-center gap-2 mt-3 text-xs font-medium tracking-widest uppercase hover:gap-4 transition-all duration-300"
                         style={{ color: "#394b33" }}>
                        {t.openMaps}
                      </a>
                    )}
                    {meta.code && (
                      <div className="inline-flex items-center gap-4 mt-4 px-5 py-3" style={{ background: "#394b33" }}>
                        <span className="section-label text-[#f2ecdc]/50">{t.codeLabel}</span>
                        <span className="text-2xl tracking-[0.2em] text-[#f2ecdc]"
                              style={{ fontFamily: "'Chillax', sans-serif", fontWeight: 700 }}>
                          {meta.code}
                        </span>
                      </div>
                    )}
                    {step.note && <p className="text-xs text-[#5C3A28]/50 mt-3 italic">{step.note}</p>}
                  </div>
                </div>
                {meta.image && (
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#e8e0d0]">
                    <Image src={meta.image} alt={step.title} fill className="object-cover"
                           sizes="(max-width: 768px) 100vw, 672px" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-7 mb-10" style={{ background: "#e8e0d0" }}>
          <p className="section-label mb-5">{t.houseRulesLabel}</p>
          <div className="space-y-3">
            {t.houseRules.map((rule) => (
              <div key={rule} className="flex items-start gap-3">
                <div className="w-1 h-1 rounded-full flex-shrink-0 mt-2" style={{ background: "#5C3A28" }} />
                <p className="text-sm text-[#5C3A28]">{rule}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-7 mb-10" style={{ border: "1px solid rgba(92,58,40,0.15)" }}>
          <p className="section-label mb-3">{t.localGuideLabel}</p>
          <p className="text-sm text-[#5C3A28] mb-4">{t.localGuideText}</p>
          <a href="https://www.airbnb.com/s/guidebooks?refinement_paths%5B%5D=/guidebooks/3821999&s=67&unique_share_id=f57875dd-2c77-4cbb-a815-12db852f4401"
             target="_blank" rel="noopener noreferrer"
             className="text-xs font-medium tracking-widest uppercase flex items-center gap-2 hover:gap-4 transition-all duration-300"
             style={{ color: "#394b33" }}>
            {t.localRecommendations}
          </a>
        </div>

        <div className="text-center py-10" style={{ borderTop: "1px solid rgba(92,58,40,0.15)" }}>
          <h2 className="text-2xl font-medium text-[#24262B] mb-3 tracking-tight">{t.needHelpHeading}</h2>
          <p className="text-sm text-[#5C3A28] mb-6">{t.needHelpText}</p>
          <a href="https://wa.me/34611483131" target="_blank" rel="noopener noreferrer" className="btn-primary">
            {t.contactWhatsapp}
          </a>
        </div>

        <div className="text-center py-8">
          <p className="text-3xl text-[#394b33]"
             style={{ fontFamily: "'BeausiteClassic', 'DM Sans', sans-serif", fontWeight: 400, fontStyle: "italic" }}>
            {t.enjoyStay}
          </p>
        </div>
      </div>
    </main>
  );
}

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="section-label text-[#f2ecdc]/40 mb-1">{label}</p>
      {children}
    </div>
  );
}
