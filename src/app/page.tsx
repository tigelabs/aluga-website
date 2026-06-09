"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeUp from "@/components/FadeUp";
import HeroCard from "@/components/HeroCard";
import ExperienceSection from "@/components/ExperienceSection";
import RoomCarousel from "@/components/RoomCarousel";
import { useLanguage } from "@/lib/i18n";

const rooms = [
  {
    id: 1,
    neighborhood: "El Born",
    city: "Barcelona",
    image: "/images/rooms/room1.jpg",
    airbnbUrl: "https://www.airbnb.com/rooms/1483507320752390531?guests=1&adults=1&s=67&unique_share_id=b19b7999-1991-424e-949f-1baccdcbf8ae",
  },
  {
    id: 2,
    neighborhood: "El Born",
    city: "Barcelona",
    image: "/images/rooms/room2.jpg",
    airbnbUrl: "https://www.airbnb.com/rooms/1483469457166652093?guests=1&adults=1&s=67&unique_share_id=539fb5a5-663c-4ccc-b70d-aea9ec686791",
  },
  {
    id: 3,
    neighborhood: "El Born",
    city: "Barcelona",
    image: "/images/rooms/room3.avif",
    airbnbUrl: "https://www.airbnb.com/rooms/1483508503365810191?guests=1&adults=1&s=67&unique_share_id=89be294f-db9e-4532-93f0-fd81191550ea",
  },
];

const testimonialMeta = [
  { name: "Adrian" },
  { name: "Marie" },
  { name: "Nataly" },
  { name: "Deyse" },
];

// English room/FAQ text — used ONLY for the untouched JSON-LD structured data.
const roomsEn = [
  {
    name: "Kingbed room with private balcony",
    description: "Bright double room steps from Barceloneta beach. Private, fully furnished, fast WiFi.",
  },
  {
    name: "Big room with two private sunny balconies",
    description: "Spacious private room in a beautifully renovated building. High ceilings, natural light.",
  },
  {
    name: "Big bedroom in amazing location in center",
    description: "Calm, well-designed room in the heart of the city. Everything ready from your first night.",
  },
];

const faqsEn = [
  { q: "How do I book a room?", a: "All rooms are booked through Airbnb. Click 'View on Airbnb' on any listing and book directly." },
  { q: "Are the rooms fully furnished?", a: "Yes. Every room includes a bed, wardrobe, desk, bedding, and towels. Kitchen and common areas fully equipped." },
  { q: "How long can I stay?", a: "We host minimum 31 days stays. Contact us for longer-term arrangements." },
  { q: "What is included?", a: "All utilities, WiFi, and weekly cleaning of common areas are included." },
  { q: "Where are your apartments?", a: "Our accommodations are at the best locations around the center — very well connected to public transports such as subways and buses." },
];

const copy = {
  en: {
    availableRooms: "Available rooms",
    soon: "Soon",
    neighborhoodHeading: "El Born, Barcelona",
    viewOnAirbnb: "View on Airbnb →",
    allRooms: "All rooms →",
    rooms: [
      { name: "Kingbed room with private balcony", description: "Bright double room steps from Barceloneta beach. Private, fully furnished, fast WiFi." },
      { name: "Big room with two private sunny balconies", description: "Spacious private room in a beautifully renovated building. High ceilings, natural light." },
      { name: "Big bedroom in amazing location in center", description: "Calm, well-designed room in the heart of the city. Everything ready from your first night." },
    ],
    howItWorksLabel: "How it works",
    howItWorksHeading: "How it works",
    steps: [
      { title: "Choose your room", text: "Browse available rooms. Each listing is honest, complete, and photographed as-is." },
      { title: "Book on Airbnb", text: "Secure your dates directly through Airbnb. Flexible dates, transparent pricing." },
      { title: "Move in, settle in", text: "Arrive to a clean, furnished room. WiFi ready. Keys waiting. No admin." },
    ],
    whoLabel: "Who it's for",
    whoHeading: "Made for people on the move",
    who: [
      { title: "Digital nomads", text: "Working remotely and looking for a stable, comfortable base in Barcelona." },
      { title: "Students", text: "Erasmus and international students who need a furnished room without the hassle." },
      { title: "Relocating professionals", text: "Moving to Barcelona for work and needing somewhere to land while you settle." },
      { title: "Mid-term stays", text: "Minimum 31 days, ideal for those who need a comfortable base for a month or more." },
    ],
    reviewsLabel: "From our guests",
    reviewsHeading: "What people say",
    reviewsCount: "· 29 reviews",
    superhost: "Superhost",
    airbnbSuperhost: "Airbnb Superhost",
    verifiedReviews: "29 verified reviews",
    testimonials: [
      { quote: "I had a great time in El Born. Close to the beach, surrounded by great cafes. Communication was direct and easy to follow.", detail: "9 years on Airbnb" },
      { quote: "Very helpful and responsive hosts. Always ready to find solutions. Very clean and nice place.", detail: "Airbnb guest" },
      { quote: "Incredible hosts, always attentive. Conveniently located for walking and transport. Building is guarded, safe, and clean.", detail: "Mexico" },
      { quote: "Matches the description perfectly — spacious, with plenty of shops and restaurants nearby.", detail: "Brazil" },
    ],
    questionsLabel: "Questions",
    faqHeading: "Frequently asked",
    faqs: [
      { q: "How do I book a room?", a: "All rooms are booked through Airbnb. Click 'View on Airbnb' on any listing and book directly." },
      { q: "Are the rooms fully furnished?", a: "Yes. Every room includes a bed, wardrobe, desk, bedding, and towels. Kitchen and common areas fully equipped." },
      { q: "How long can I stay?", a: "We host minimum 31 days stays. Contact us for longer-term arrangements." },
      { q: "What is included?", a: "All utilities, WiFi, and weekly cleaning of common areas are included." },
      { q: "Where are your apartments?", a: "Our accommodations are at the best locations around the center — very well connected to public transports such as subways and buses." },
    ],
    ctaLabel: "Ready to arrive",
    ctaHeading: "Find your place in Barcelona",
    ctaText: "Rooms available now. Check Availability",
    viewRooms: "View Rooms →",
  },
  es: {
    availableRooms: "Habitaciones disponibles",
    soon: "Pronto",
    neighborhoodHeading: "El Born, Barcelona",
    viewOnAirbnb: "Ver en Airbnb →",
    allRooms: "Todas las habitaciones →",
    rooms: [
      { name: "Habitación con cama de matrimonio y balcón privado", description: "Habitación doble luminosa a pocos pasos de la playa de la Barceloneta. Privada, totalmente amueblada y con WiFi rápido." },
      { name: "Habitación amplia con dos balcones privados y soleados", description: "Habitación privada y espaciosa en un edificio bellamente reformado. Techos altos y luz natural." },
      { name: "Habitación amplia en una ubicación increíble en el centro", description: "Habitación tranquila y bien diseñada en pleno corazón de la ciudad. Todo listo desde tu primera noche." },
    ],
    howItWorksLabel: "Cómo funciona",
    howItWorksHeading: "Cómo funciona",
    steps: [
      { title: "Elige tu habitación", text: "Explora las habitaciones disponibles. Cada anuncio es honesto, completo y fotografiado tal cual es." },
      { title: "Reserva en Airbnb", text: "Asegura tus fechas directamente a través de Airbnb. Fechas flexibles y precios transparentes." },
      { title: "Múdate y siéntete como en casa", text: "Llega a una habitación limpia y amueblada. WiFi listo. Llaves esperándote. Sin trámites." },
    ],
    whoLabel: "Para quién es",
    whoHeading: "Pensado para quienes están en movimiento",
    who: [
      { title: "Nómadas digitales", text: "Que trabajan en remoto y buscan una base estable y cómoda en Barcelona." },
      { title: "Estudiantes", text: "Estudiantes Erasmus e internacionales que necesitan una habitación amueblada sin complicaciones." },
      { title: "Profesionales en traslado", text: "Que se mudan a Barcelona por trabajo y necesitan un lugar donde aterrizar mientras se instalan." },
      { title: "Estancias de media duración", text: "Desde 31 días, ideal para quienes necesitan una base cómoda durante un mes o más." },
    ],
    reviewsLabel: "De nuestros huéspedes",
    reviewsHeading: "Lo que dicen",
    reviewsCount: "· 29 reseñas",
    superhost: "Superhost",
    airbnbSuperhost: "Superhost de Airbnb",
    verifiedReviews: "29 reseñas verificadas",
    testimonials: [
      { quote: "Lo pasé genial en El Born. Cerca de la playa y rodeado de cafeterías estupendas. La comunicación fue directa y muy fácil de seguir.", detail: "9 años en Airbnb" },
      { quote: "Anfitriones muy atentos y disponibles. Siempre dispuestos a buscar soluciones. Un lugar muy limpio y agradable.", detail: "Huésped de Airbnb" },
      { quote: "Anfitriones increíbles, siempre pendientes. Bien situado para ir a pie y en transporte. El edificio es vigilado, seguro y limpio.", detail: "México" },
      { quote: "Coincide perfectamente con la descripción: espacioso y con muchas tiendas y restaurantes cerca.", detail: "Brasil" },
    ],
    questionsLabel: "Preguntas",
    faqHeading: "Preguntas frecuentes",
    faqs: [
      { q: "¿Cómo reservo una habitación?", a: "Todas las habitaciones se reservan a través de Airbnb. Haz clic en 'Ver en Airbnb' en cualquier anuncio y reserva directamente." },
      { q: "¿Las habitaciones están totalmente amuebladas?", a: "Sí. Cada habitación incluye cama, armario, escritorio, ropa de cama y toallas. La cocina y las zonas comunes están totalmente equipadas." },
      { q: "¿Cuánto tiempo puedo quedarme?", a: "Ofrecemos estancias de mínimo 31 días. Contáctanos para estancias de mayor duración." },
      { q: "¿Qué está incluido?", a: "Todos los suministros, el WiFi y la limpieza semanal de las zonas comunes están incluidos." },
      { q: "¿Dónde están vuestros apartamentos?", a: "Nuestros alojamientos están en las mejores ubicaciones del centro, muy bien conectados con el transporte público, como el metro y los autobuses." },
    ],
    ctaLabel: "Listo para llegar",
    ctaHeading: "Encuentra tu lugar en Barcelona",
    ctaText: "Habitaciones disponibles ahora. Consulta la disponibilidad",
    viewRooms: "Ver Habitaciones →",
  },
  nl: {
    availableRooms: "Beschikbare kamers",
    soon: "Binnenkort",
    neighborhoodHeading: "El Born, Barcelona",
    viewOnAirbnb: "Bekijk op Airbnb →",
    allRooms: "Alle kamers →",
    rooms: [
      { name: "Kamer met kingsizebed en privébalkon", description: "Lichte tweepersoonskamer op een paar stappen van het strand van Barceloneta. Privé, volledig ingericht en met snelle WiFi." },
      { name: "Ruime kamer met twee zonnige privébalkons", description: "Ruime privékamer in een prachtig gerenoveerd gebouw. Hoge plafonds en veel natuurlijk licht." },
      { name: "Ruime slaapkamer op een geweldige locatie in het centrum", description: "Rustige, goed ingerichte kamer in het hart van de stad. Alles staat klaar vanaf je eerste nacht." },
    ],
    howItWorksLabel: "Hoe het werkt",
    howItWorksHeading: "Hoe het werkt",
    steps: [
      { title: "Kies je kamer", text: "Blader door de beschikbare kamers. Elke advertentie is eerlijk, volledig en gefotografeerd zoals het is." },
      { title: "Boek op Airbnb", text: "Reserveer je data rechtstreeks via Airbnb. Flexibele data en transparante prijzen." },
      { title: "Trek in, voel je thuis", text: "Kom aan in een schone, ingerichte kamer. WiFi klaar. Sleutels liggen klaar. Geen administratie." },
    ],
    whoLabel: "Voor wie",
    whoHeading: "Gemaakt voor mensen onderweg",
    who: [
      { title: "Digitale nomaden", text: "Die op afstand werken en op zoek zijn naar een stabiele, comfortabele uitvalsbasis in Barcelona." },
      { title: "Studenten", text: "Erasmus- en internationale studenten die zonder gedoe een ingerichte kamer nodig hebben." },
      { title: "Verhuizende professionals", text: "Die voor hun werk naar Barcelona komen en een plek nodig hebben om te landen terwijl ze zich settelen." },
      { title: "Verblijf op middellange termijn", text: "Minimaal 31 dagen, ideaal voor wie een comfortabele uitvalsbasis nodig heeft voor een maand of langer." },
    ],
    reviewsLabel: "Van onze gasten",
    reviewsHeading: "Wat mensen zeggen",
    reviewsCount: "· 29 reviews",
    superhost: "Superhost",
    airbnbSuperhost: "Airbnb Superhost",
    verifiedReviews: "29 geverifieerde reviews",
    testimonials: [
      { quote: "Ik heb een fijne tijd gehad in El Born. Dicht bij het strand en omringd door geweldige cafés. De communicatie was direct en makkelijk te volgen.", detail: "9 jaar op Airbnb" },
      { quote: "Heel behulpzame en vlot reagerende gastheren. Altijd klaar om oplossingen te vinden. Een heel propere en aangename plek.", detail: "Airbnb-gast" },
      { quote: "Ongelofelijke gastheren, altijd attent. Handig gelegen om te wandelen en met het openbaar vervoer. Het gebouw is bewaakt, veilig en proper.", detail: "Mexico" },
      { quote: "Komt perfect overeen met de beschrijving — ruim, met volop winkels en restaurants in de buurt.", detail: "Brazilië" },
    ],
    questionsLabel: "Vragen",
    faqHeading: "Veelgestelde vragen",
    faqs: [
      { q: "Hoe boek ik een kamer?", a: "Alle kamers worden geboekt via Airbnb. Klik op 'Bekijk op Airbnb' bij een advertentie en boek rechtstreeks." },
      { q: "Zijn de kamers volledig ingericht?", a: "Ja. Elke kamer bevat een bed, kleerkast, bureau, beddengoed en handdoeken. Keuken en gemeenschappelijke ruimtes zijn volledig uitgerust." },
      { q: "Hoe lang kan ik blijven?", a: "Wij ontvangen gasten voor minimaal 31 dagen. Neem contact met ons op voor verblijven op langere termijn." },
      { q: "Wat is inbegrepen?", a: "Alle nutsvoorzieningen, WiFi en de wekelijkse schoonmaak van de gemeenschappelijke ruimtes zijn inbegrepen." },
      { q: "Waar liggen jullie appartementen?", a: "Onze accommodaties liggen op de beste locaties rond het centrum — heel goed verbonden met het openbaar vervoer, zoals metro en bus." },
    ],
    ctaLabel: "Klaar om aan te komen",
    ctaHeading: "Vind jouw plek in Barcelona",
    ctaText: "Kamers nu beschikbaar. Bekijk de beschikbaarheid",
    viewRooms: "Bekijk Kamers →",
  },
} as const;

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "ALUGA — Furnished Rooms in El Born, Barcelona",
  itemListElement: rooms.map((room, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: roomsEn[i].name,
    url: room.airbnbUrl,
    description: roomsEn[i].description,
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqsEn.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  const { lang } = useLanguage();
  const t = copy[lang];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main>

        {/* ── HERO ── */}
        <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
          <video
            src="/images/Hero.mp4"
            autoPlay loop muted playsInline
            poster="/images/hero-poster.jpg"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "rgba(36,38,43,0.52)" }} />
          <HeroCard />
        </section>

        {/* ── CITY SELECTOR + ROOMS ── */}
        <section className="bg-[#f2ecdc]" style={{ paddingTop: "clamp(4rem, 8vw, 7rem)", paddingBottom: "clamp(5rem, 10vw, 9rem)" }}>
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">

            {/* 1. Label */}
            <FadeUp>
              <p className="section-label mb-5">{t.availableRooms}</p>
            </FadeUp>

            {/* 2. City filter — sandwiched between two rules */}
            <div style={{ borderTop: "1px solid rgba(92,58,40,0.14)" }}>
              <div className="flex items-center justify-center gap-3 py-5 overflow-x-auto">
                <button
                  className="px-6 py-2.5 text-xs font-medium tracking-widest uppercase whitespace-nowrap transition-opacity duration-200 hover:opacity-80"
                  style={{ background: "#394b33", color: "#f2ecdc", borderRadius: "4px" }}
                >
                  Barcelona
                </button>
                {["Valencia", "Malaga"].map((city) => (
                  <button
                    key={city}
                    disabled
                    className="px-6 py-2.5 text-xs font-medium tracking-widest uppercase whitespace-nowrap flex items-center gap-2 cursor-not-allowed"
                    style={{ border: "1px solid rgba(92,58,40,0.2)", color: "rgba(92,58,40,0.35)", borderRadius: "4px" }}
                  >
                    {city}
                    <span className="text-[9px] normal-case px-1.5 py-0.5"
                          style={{ border: "1px solid rgba(92,58,40,0.2)", borderRadius: "2px" }}>
                      {t.soon}
                    </span>
                  </button>
                ))}
              </div>
              <div style={{ borderTop: "1px solid rgba(92,58,40,0.14)" }} />
            </div>

            {/* 3. Neighbourhood heading — below buttons */}
            <FadeUp>
              <div className="mt-8 mb-6">
                <h2 className="text-display-md text-[#24262B]">{t.neighborhoodHeading}</h2>
              </div>
            </FadeUp>

            {/* Rooms grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-8">
              {rooms.map((room, i) => (
                <FadeUp key={room.id} delay={i * 120}>
                  <article
                    className="group flex flex-col card-hover"
                    style={{ border: "1px solid rgba(92,58,40,0.14)", borderRadius: "4px", overflow: "hidden" }}
                  >
                    {/* Image carousel — auto-plays on hover */}
                    <div className="relative overflow-hidden bg-[#e8e0d0]" style={{ aspectRatio: "4/3" }}>
                      <RoomCarousel
                        images={Array.from(
                          { length: 5 },
                          (_, k) => `/images/rooms/Room ${room.id}-${k + 1}.jpg`
                        )}
                        alt={t.rooms[i].name}
                      />
                    </div>
                    {/* Card body — mocha 40% */}
                    <div
                      className="flex flex-col flex-1 p-6"
                      style={{ background: "rgba(112,100,91,0.1)" }}
                    >
                      <div className="flex items-baseline gap-2 mb-2">
                        <p className="text-sm font-medium tracking-wider uppercase" style={{ color: "#5C3A28" }}>
                          {room.neighborhood}
                        </p>
                        <span style={{ color: "rgba(92,58,40,0.4)", fontSize: "0.7rem" }}>·</span>
                        <p className="text-sm font-medium tracking-wider uppercase" style={{ color: "#5C3A28" }}>
                          {room.city}
                        </p>
                      </div>
                      <h3 className="text-xl font-medium mb-3 tracking-tight" style={{ color: "#24262B" }}>
                        {t.rooms[i].name}
                      </h3>
                      <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "#5C3A28" }}>
                        {t.rooms[i].description}
                      </p>
                      <a
                        href={room.airbnbUrl} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase transition-all duration-300 hover:gap-4"
                        style={{ color: "#394b33" }}
                      >
                        {t.viewOnAirbnb}
                      </a>
                    </div>
                  </article>
                </FadeUp>
              ))}
            </div>

            {/* All rooms — below grid */}
            <div className="flex justify-center mt-12">
              <a href="https://www.airbnb.com/users/profile/1483367651286389333?previous_page_name=PdpHomeMarketplace" target="_blank" rel="noopener noreferrer" className="btn-outline">
                {t.allRooms}
              </a>
            </div>

          </div>
        </section>

        {/* ── HOW IT WORKS — green ── */}
        <section className="section-spacing bg-[#394b33]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <FadeUp>
              <p className="section-label text-[#f2ecdc]/40 mb-8 text-center">{t.howItWorksLabel}</p>
              <h2 className="text-display-xl text-[#f2ecdc] text-center mb-14">
                {t.howItWorksHeading}
              </h2>
            </FadeUp>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {["01", "02", "03"].map((n, i) => {
                const step = { n, ...t.steps[i] };
                return (
                <FadeUp key={step.n} delay={i * 150}>
                  <div
                    className="p-10 md:p-14 flex flex-col card-hover-dark"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(242,236,220,0.1)",
                      borderRadius: "4px",
                    }}
                  >
                    <p className="leading-none select-none mb-8"
                       style={{ fontSize: "5rem", fontFamily: "'Chillax', sans-serif", fontWeight: 700, color: "rgba(242,236,220,0.1)" }}>
                      {step.n}
                    </p>
                    <h3 className="text-2xl text-[#f2ecdc] mb-4 tracking-tight">{step.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(242,236,220,0.7)" }}>{step.text}</p>
                  </div>
                </FadeUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE — interactive, client component ── */}
        <ExperienceSection />

        {/* ── WHO IT'S FOR — cream ── */}
        <section className="section-spacing bg-[#f2ecdc]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <FadeUp>
              <p className="section-label mb-4 text-center">{t.whoLabel}</p>
              <h2 className="text-display-md text-[#24262B] text-center mb-12">{t.whoHeading}</h2>
            </FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {[
                (
                  <svg key="i0" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="12" rx="1.5" />
                    <path d="M2 20h20" />
                  </svg>
                ),
                (
                  <svg key="i1" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                    <path d="M6 12v5c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5v-5" />
                    <path d="M22 10v5" />
                  </svg>
                ),
                (
                  <svg key="i2" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="7" width="18" height="13" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    <path d="M3 12.5h18" />
                  </svg>
                ),
                (
                  <svg key="i3" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M8 3v4M16 3v4M3 10h18" />
                  </svg>
                ),
              ].map((icon, i) => (
                <FadeUp key={t.who[i].title} delay={i * 100}>
                  <div
                    className="p-8 md:p-10 h-full card-hover-mocha"
                    style={{ background: "rgba(112,100,91,0.4)", borderRadius: "4px" }}
                  >
                    <div className="mb-6" style={{ color: "#5C3A28" }}>{icon}</div>
                    <h3 className="text-xl font-medium mb-3 tracking-tight" style={{ color: "#24262B" }}>{t.who[i].title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#5C3A28" }}>{t.who[i].text}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── REVIEWS — mocha bg, asymmetric grid ── */}
        <section className="section-spacing" style={{ background: "#70645B" }}>
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <FadeUp>
              <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10">
                <div>
                  <p className="section-label mb-4" style={{ color: "rgba(242,236,220,0.5)" }}>{t.reviewsLabel}</p>
                  <h2 className="text-display-md" style={{ color: "#f2ecdc" }}>{t.reviewsHeading}</h2>
                </div>
                <div
                  className="flex items-center gap-5 px-6 py-4"
                  style={{
                    background: "rgba(242,236,220,0.07)",
                    border: "1px solid rgba(242,236,220,0.1)",
                    borderRadius: "4px",
                  }}
                >
                  <span style={{ color: "#E8CC7A", fontSize: "1.5rem", letterSpacing: "0.12em" }}>★★★★★</span>
                  <span className="text-3xl font-medium tracking-tight" style={{ color: "#f2ecdc" }}>5.0</span>
                  <span className="text-base" style={{ color: "rgba(242,236,220,0.5)" }}>{t.reviewsCount}</span>
                  <span
                    className="text-xs font-medium tracking-widest uppercase px-3 py-1.5"
                    style={{ background: "#394b33", color: "#f2ecdc", borderRadius: "3px" }}
                  >
                    {t.superhost}
                  </span>
                </div>
              </div>
            </FadeUp>

            {/* ── Desktop asymmetric grid ── */}
            <div
              className="hidden md:grid gap-3"
              style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr", gridAutoRows: "280px" }}
            >
              {/* Block A: wide image + overlay (cols 1-2, row 1) */}
              <div className="review-tile" style={{ gridColumn: "1/3", gridRow: "1/2", position: "relative", borderRadius: "4px", overflow: "hidden" }}>
                <Image src="/images/Review Adrian.png" alt="Adrian, a 9-year Airbnb guest, reviewing his ALUGA stay in El Born" fill className="object-cover" sizes="50vw" />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(36,38,43,0.85) 0%, rgba(36,38,43,0.2) 60%, transparent 100%)" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "2rem" }}>
                  <p className="text-sm font-medium leading-snug mb-3" style={{ color: "#f2ecdc" }}>
                    &ldquo;{t.testimonials[0].quote}&rdquo;
                  </p>
                  <p className="text-xs font-medium tracking-wide" style={{ color: "rgba(242,236,220,0.6)" }}>
                    — {testimonialMeta[0].name} · {t.testimonials[0].detail}
                  </p>
                </div>
              </div>

              {/* Block B: text only, cream bg (col 3, row 1) */}
              <div
                className="review-tile"
                style={{
                  gridColumn: "3/4", gridRow: "1/2",
                  background: "#f2ecdc",
                  padding: "2rem",
                  display: "flex", flexDirection: "column", justifyContent: "space-between",
                  borderRadius: "4px",
                }}
              >
                <div>
                  <p style={{ color: "#E8CC7A", fontSize: "1.25rem", letterSpacing: "0.1em", marginBottom: "1rem" }}>★★★★★</p>
                  <p className="text-sm leading-relaxed" style={{ color: "#24262B" }}>
                    &ldquo;{t.testimonials[1].quote}&rdquo;
                  </p>
                </div>
                <p className="text-xs font-medium tracking-wide" style={{ color: "#5C3A28" }}>
                  — {testimonialMeta[1].name} · {t.testimonials[1].detail}
                </p>
              </div>

              {/* Block C: tall vertical image + overlay (col 4, rows 1-2) */}
              <div className="review-tile" style={{ gridColumn: "4/5", gridRow: "1/3", position: "relative", borderRadius: "4px", overflow: "hidden" }}>
                <Image src="/images/Review Nataly.png" alt="Nataly from Mexico, reviewing her ALUGA stay in central Barcelona" fill className="object-cover" sizes="25vw" />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(36,38,43,0.9) 0%, rgba(36,38,43,0.15) 70%, transparent 100%)" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.75rem" }}>
                  <p className="text-sm font-medium leading-snug mb-3" style={{ color: "#f2ecdc" }}>
                    &ldquo;{t.testimonials[2].quote}&rdquo;
                  </p>
                  <p className="text-xs font-medium tracking-wide" style={{ color: "rgba(242,236,220,0.6)" }}>
                    — {testimonialMeta[2].name} · {t.testimonials[2].detail}
                  </p>
                </div>
              </div>

              {/* Block D: text, beige card (col 1, row 2) */}
              <div
                className="review-tile"
                style={{
                  gridColumn: "1/2", gridRow: "2/3",
                  background: "#f2ecdc",
                  padding: "2rem",
                  display: "flex", flexDirection: "column", justifyContent: "space-between",
                  borderRadius: "4px",
                }}
              >
                <div>
                  <p style={{ color: "#E8CC7A", fontSize: "1.25rem", letterSpacing: "0.1em", marginBottom: "1rem" }}>★★★★★</p>
                  <p className="text-sm leading-relaxed" style={{ color: "#24262B" }}>
                    &ldquo;{t.testimonials[3].quote}&rdquo;
                  </p>
                </div>
                <p className="text-xs font-medium tracking-wide" style={{ color: "#5C3A28" }}>
                  — {testimonialMeta[3].name} · {t.testimonials[3].detail}
                </p>
              </div>

              {/* Block E: image only (col 2, row 2) */}
              <div className="review-tile" style={{ gridColumn: "2/3", gridRow: "2/3", position: "relative", borderRadius: "4px", overflow: "hidden" }}>
                <Image src="/images/Image block 7.png" alt="Interior detail of an ALUGA furnished room in El Born, Barcelona" fill className="object-cover" sizes="25vw" />
              </div>

              {/* Block F: green stats (col 3, row 2) */}
              <div
                className="review-tile"
                style={{
                  gridColumn: "3/4", gridRow: "2/3",
                  background: "#394b33",
                  padding: "2rem",
                  display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center",
                  borderRadius: "4px",
                  gap: "0.5rem",
                }}
              >
                <p style={{ color: "#f2ecdc", fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 500, lineHeight: 1, letterSpacing: "-0.02em" }}>5.0★</p>
                <p className="text-xs tracking-widest uppercase" style={{ color: "rgba(242,236,220,0.5)", marginTop: "0.5rem" }}>{t.airbnbSuperhost}</p>
                <p className="text-xs" style={{ color: "rgba(242,236,220,0.4)" }}>{t.verifiedReviews}</p>
              </div>
            </div>

            {/* ── Mobile: simple stacked grid ── */}
            <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.testimonials.map((review, i) => (
                <div
                  key={testimonialMeta[i].name}
                  className="p-6 review-tile"
                  style={{
                    background: i % 2 === 0 ? "#f2ecdc" : "rgba(242,236,220,0.1)",
                    borderRadius: "4px",
                    border: "1px solid rgba(242,236,220,0.1)",
                  }}
                >
                  <p style={{ color: "#E8CC7A", fontSize: "1.25rem", marginBottom: "0.75rem" }}>★★★★★</p>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: i % 2 === 0 ? "#24262B" : "#f2ecdc" }}>
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="text-xs font-medium tracking-wide" style={{ color: i % 2 === 0 ? "#5C3A28" : "rgba(242,236,220,0.5)" }}>
                    — {testimonialMeta[i].name} · {review.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ — green individual boxes ── */}
        <section id="faq" className="section-spacing bg-[#f2ecdc] scroll-mt-20">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="max-w-3xl mx-auto" data-faq-content>
              <FadeUp>
                <p className="section-label mb-4">{t.questionsLabel}</p>
                <h2 className="text-display-md text-[#24262B] mb-10">{t.faqHeading}</h2>
              </FadeUp>
              <div className="flex flex-col gap-3">
                {t.faqs.map((faq, i) => (
                  <FadeUp key={i} delay={i * 60}>
                    <details
                      className="group cursor-pointer faq-item"
                      style={{ background: "#394b33", borderRadius: "4px" }}
                    >
                      <summary className="flex items-center justify-between list-none gap-4 px-7 py-5">
                        <span className="text-base font-medium tracking-tight" style={{ color: "#f2ecdc" }}>{faq.q}</span>
                        <span className="flex-shrink-0 w-5 h-5 relative">
                          <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2" style={{ background: "#f2ecdc" }} />
                          <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 transition-all duration-300 group-open:opacity-0" style={{ background: "#f2ecdc" }} />
                        </span>
                      </summary>
                      <p className="text-sm leading-relaxed px-7 pb-6" style={{ color: "rgba(242,236,220,0.7)" }}>{faq.a}</p>
                    </details>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FINAL CTA — green ── */}
        <section className="section-spacing bg-[#394b33] text-center">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <FadeUp>
              <p className="section-label text-[#f2ecdc]/40 mb-6">{t.ctaLabel}</p>
              <h2 className="text-display-xl text-[#f2ecdc] mb-8 max-w-2xl mx-auto">
                {t.ctaHeading}
              </h2>
              <p className="mb-12 text-lg" style={{ color: "rgba(242,236,220,0.55)" }}>{t.ctaText}</p>
              <a href="https://www.airbnb.com/users/profile/1483367651286389333?previous_page_name=PdpHomeMarketplace" target="_blank" rel="noopener noreferrer" className="btn-cream">{t.viewRooms}</a>
            </FadeUp>
          </div>
        </section>

      </main>

      <Footer />

      {/* ── BIG EDITORIAL ALUGA — green bg, middle-aligned ── */}
      <div
        className="overflow-hidden"
        style={{
          background: "#394b33",
          height: "23vw",
          display: "flex",
          alignItems: "flex-start",
        }}
      >
        <p
          className="text-center select-none whitespace-nowrap w-full"
          style={{
            fontFamily: "'Chillax', sans-serif",
            fontWeight: 700,
            fontSize: "32vw",
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: "rgba(242,236,220,0.1)",
            margin: -45,
            padding: 0,
          }}
        >
          ALUGA
        </p>
      </div>
    </>
  );
}
