"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeUp from "@/components/FadeUp";
import RoomCarousel from "@/components/RoomCarousel";
import { useLanguage } from "@/lib/i18n";

const WHATSAPP_URL = "https://wa.me/34611483131";

const copy = {
  en: {
    heroTitle: ["Your apartment", "Our responsibility"],
    heroSubtitle: ["Your asset in trusted hands", "Guaranteed rent, Zero stress"],
    heroCta: "Get a free proposal →",
    heroTrust: "Verified guests  •  Professional maintenance  •  Full management",

    peaceLabel: "Peace of mind",
    peaceTitle: ["Owning a rental", "shouldn't feel stressful"],
    peaceBullets: [
      "Guaranteed monthly payments",
      "No guest communication or operational stress",
      "Frequent professional cleaning and maintenance",
      "Carefully selected and verified guests",
      "Your apartment constantly monitored and cared for",
      "Damage protection and professional oversight",
    ],
    quoteLabel: "What owners tell us",
    quote: "“We simply hand over the keys and know the apartment is in good hands.”",

    howLabel: "How it works",
    howTitle: "A simple and reliable process",
    howSteps: [
      {
        title: "We evaluate your apartment",
        text: "We review your property and prepare a tailored rental proposal based on its location and potential.",
      },
      {
        title: "We prepare everything",
        text: "If needed, we help upgrade, furnish, or style the apartment to prepare it for professional operation.",
      },
      {
        title: "We take full responsibility",
        text: "From guests and cleaning to maintenance and daily operations — we handle everything while you receive fixed monthly rent.",
      },
    ],

    benefitsLabel: "What you get",
    benefitsTitle: ["Everything managed", "professionally"],
    benefits: [
      {
        title: "Guaranteed monthly rent",
        text: "Receive fixed monthly payments with consistency and predictability.",
      },
      {
        title: "Verified & selected guests",
        text: "We carefully screen guests to ensure respectful stays and proper care of your apartment.",
      },
      {
        title: "Cleaning & maintenance",
        text: "Your apartment is professionally cleaned, inspected, and maintained regularly to stay in excellent condition.",
      },
      {
        title: "Damage protection",
        text: "We operate with protection measures and oversight designed to minimize risks and protect your property.",
      },
      {
        title: "Complete peace of mind",
        text: "No operational stress, no late-night issues, no daily management responsibilities.",
      },
      {
        title: "Long-term property care",
        text: "Frequent inspections, professional cleaning, and proactive maintenance help keep your apartment in excellent condition over time.",
      },
    ],

    improveBeforeTag: "Before",
    improveAfterTag: "After",
    improveBeforeAlt: "An ALUGA apartment before professional preparation",
    improveAfterAlt: "The same ALUGA apartment after professional preparation",
    improveLabel: "Apartment improvement",
    improveTitle: ["Not ready yet?", "We can help with that."],
    improvePara:
      "Some apartments have great potential but need a little work before reaching their maximum value. We help owners renovate, furnish, and decorate properties professionally and cost-effectively.",
    improveBullets: [
      "Interior upgrades and improvements",
      "Furniture and decoration assistance",
      "Modern, guest-ready styling",
      "Optimized layouts for better performance",
      "Cost-efficient, professional guidance",
    ],
    improveClosing:
      "A well-prepared apartment attracts better guests, performs better, and stays valuable over time.",

    trustLabel: "Why owners trust us",
    trustPoints: [
      {
        title: "5-star guest standards",
        text: "Professional hospitality and meticulous apartment care.",
      },
      {
        title: "Carefully managed properties",
        text: "Each apartment operated with attention and oversight.",
      },
      {
        title: "100% handled by us",
        text: "Owners never deal with daily operations.",
      },
    ],

    ownersLabel: "Who it's for",
    ownersTitle: ["Designed for owners", "who want reliability"],
    ownerTypes: [
      {
        title: "Busy professionals",
        text: "Enjoy reliable monthly rent without dealing with guests, maintenance, or daily operational issues.",
      },
      {
        title: "Real estate investors",
        text: "A hands-off rental solution designed for owners who value stability, professionalism, and long-term property care.",
      },
      {
        title: "Owners tired of traditional renting",
        text: "Avoid unreliable tenants, late payments, and property neglect with verified guests, professional cleaning, and continuous oversight.",
      },
    ],

    faqLabel: "Questions",
    faqTitle: "Common questions",
    faqs: [
      {
        q: "How does the fixed rent model work?",
        a: "We lease your apartment directly for a fixed monthly amount and professionally operate it ourselves. You receive predictable rent without dealing with guests or daily operations.",
      },
      {
        q: "Do I still receive rent if the apartment is vacant?",
        a: "Yes. Your monthly payment is fixed based on our agreement and does not depend on occupancy.",
      },
      {
        q: "Who stays in the apartment?",
        a: "We carefully select and verify guests to maintain quality standards and ensure respectful stays.",
      },
      {
        q: "How do you protect the apartment from damages?",
        a: "We operate with continuous oversight, professional cleaning, regular inspections, and protection measures designed to keep the apartment safe and well maintained.",
      },
      {
        q: "Is the apartment cleaned and maintained regularly?",
        a: "Yes. The apartment is professionally cleaned and monitored frequently to maintain its condition and presentation.",
      },
      {
        q: "Can you help if my apartment is not ready yet?",
        a: "Absolutely. We can assist with furnishing, decoration, improvements, and preparation to make the apartment ready for professional operation.",
      },
      {
        q: "How long does the partnership agreement last?",
        a: "The agreement duration depends on the apartment and owner preferences. We focus on stable and long-term partnerships whenever possible.",
      },
      {
        q: "How quickly can I receive a rental proposal?",
        a: "Usually within 24–48 hours after reviewing your apartment details.",
      },
    ],

    ctaLabel: "Get started",
    ctaTitle: ["Let your apartment", "generate value", "without the stress"],
    ctaPara:
      "Tell us about your property and receive a professional rental proposal tailored to your apartment.",
    ctaWhatsapp: "Message us on WhatsApp →",
    ctaChecklist: ["No obligation", "Free evaluation", "Proposal within 24–48h"],
    thankYouTitle: "Thank you.",
    thankYouText:
      "We'll review your apartment and send a tailored proposal within 24–48 hours.",
    fieldName: "Your name",
    fieldCity: "City",
    fieldPropertyType: "Property type",
    selectType: "Select type",
    propertyTypeOptions: ["Apartment", "Studio", "House / Villa", "Other"],
    fieldRooms: "Number of rooms",
    selectRooms: "Select rooms",
    submitButton: "Get my proposal →",
    footerMicrocopy:
      "Professional apartment management focused on stability, property care, and peace of mind for owners.",
  },

  es: {
    heroTitle: ["Tu apartamento", "Nuestra responsabilidad"],
    heroSubtitle: ["Tu patrimonio en manos de confianza", "Renta garantizada, cero estrés"],
    heroCta: "Solicita una propuesta gratuita →",
    heroTrust: "Huéspedes verificados  •  Mantenimiento profesional  •  Gestión integral",

    peaceLabel: "Tranquilidad",
    peaceTitle: ["Tener un piso en alquiler", "no debería generar estrés"],
    peaceBullets: [
      "Pagos mensuales garantizados",
      "Sin comunicación con huéspedes ni estrés operativo",
      "Limpieza y mantenimiento profesional frecuentes",
      "Huéspedes cuidadosamente seleccionados y verificados",
      "Tu apartamento supervisado y cuidado en todo momento",
      "Protección frente a daños y supervisión profesional",
    ],
    quoteLabel: "Lo que nos dicen los propietarios",
    quote: "“Simplemente entregamos las llaves y sabemos que el apartamento está en buenas manos.”",

    howLabel: "Cómo funciona",
    howTitle: "Un proceso sencillo y fiable",
    howSteps: [
      {
        title: "Evaluamos tu apartamento",
        text: "Analizamos tu propiedad y preparamos una propuesta de alquiler a medida según su ubicación y potencial.",
      },
      {
        title: "Lo preparamos todo",
        text: "Si es necesario, te ayudamos a mejorar, amueblar o decorar el apartamento para dejarlo listo para una gestión profesional.",
      },
      {
        title: "Asumimos toda la responsabilidad",
        text: "Desde los huéspedes y la limpieza hasta el mantenimiento y la operativa diaria: nos encargamos de todo mientras tú recibes una renta mensual fija.",
      },
    ],

    benefitsLabel: "Lo que obtienes",
    benefitsTitle: ["Todo gestionado", "profesionalmente"],
    benefits: [
      {
        title: "Renta mensual garantizada",
        text: "Recibe pagos mensuales fijos con constancia y previsibilidad.",
      },
      {
        title: "Huéspedes verificados y seleccionados",
        text: "Seleccionamos cuidadosamente a los huéspedes para garantizar estancias respetuosas y el buen cuidado de tu apartamento.",
      },
      {
        title: "Limpieza y mantenimiento",
        text: "Tu apartamento se limpia, inspecciona y mantiene de forma profesional con regularidad para conservarlo en excelente estado.",
      },
      {
        title: "Protección frente a daños",
        text: "Operamos con medidas de protección y supervisión diseñadas para minimizar riesgos y proteger tu propiedad.",
      },
      {
        title: "Total tranquilidad",
        text: "Sin estrés operativo, sin problemas a altas horas de la noche, sin responsabilidades de gestión diaria.",
      },
      {
        title: "Cuidado del inmueble a largo plazo",
        text: "Inspecciones frecuentes, limpieza profesional y mantenimiento proactivo ayudan a conservar tu apartamento en excelente estado con el tiempo.",
      },
    ],

    improveBeforeTag: "Antes",
    improveAfterTag: "Después",
    improveBeforeAlt: "Un apartamento de ALUGA antes de la preparación profesional",
    improveAfterAlt: "El mismo apartamento de ALUGA después de la preparación profesional",
    improveLabel: "Mejora del apartamento",
    improveTitle: ["¿Aún no está listo?", "Podemos ayudarte con eso."],
    improvePara:
      "Algunos apartamentos tienen un gran potencial, pero necesitan un poco de trabajo antes de alcanzar su máximo valor. Ayudamos a los propietarios a reformar, amueblar y decorar sus propiedades de forma profesional y rentable.",
    improveBullets: [
      "Mejoras y renovaciones de interiores",
      "Asesoramiento en mobiliario y decoración",
      "Estilismo moderno y listo para huéspedes",
      "Distribuciones optimizadas para un mejor rendimiento",
      "Asesoramiento profesional y rentable",
    ],
    improveClosing:
      "Un apartamento bien preparado atrae mejores huéspedes, rinde mejor y mantiene su valor con el tiempo.",

    trustLabel: "Por qué los propietarios confían en nosotros",
    trustPoints: [
      {
        title: "Estándares de 5 estrellas",
        text: "Hospitalidad profesional y un cuidado meticuloso del apartamento.",
      },
      {
        title: "Propiedades gestionadas con cuidado",
        text: "Cada apartamento se opera con atención y supervisión.",
      },
      {
        title: "100% gestionado por nosotros",
        text: "Los propietarios nunca se ocupan de la operativa diaria.",
      },
    ],

    ownersLabel: "Para quién es",
    ownersTitle: ["Pensado para propietarios", "que buscan fiabilidad"],
    ownerTypes: [
      {
        title: "Profesionales ocupados",
        text: "Disfruta de una renta mensual fiable sin tener que ocuparte de huéspedes, mantenimiento ni problemas operativos diarios.",
      },
      {
        title: "Inversores inmobiliarios",
        text: "Una solución de alquiler sin complicaciones, pensada para propietarios que valoran la estabilidad, la profesionalidad y el cuidado del inmueble a largo plazo.",
      },
      {
        title: "Propietarios cansados del alquiler tradicional",
        text: "Evita inquilinos poco fiables, impagos y el deterioro de tu propiedad con huéspedes verificados, limpieza profesional y supervisión continua.",
      },
    ],

    faqLabel: "Preguntas",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Cómo funciona el modelo de renta fija?",
        a: "Alquilamos tu apartamento directamente por un importe mensual fijo y lo gestionamos nosotros de forma profesional. Recibes una renta previsible sin tener que ocuparte de los huéspedes ni de la operativa diaria.",
      },
      {
        q: "¿Sigo recibiendo la renta si el apartamento está vacío?",
        a: "Sí. Tu pago mensual es fijo según nuestro acuerdo y no depende de la ocupación.",
      },
      {
        q: "¿Quién se aloja en el apartamento?",
        a: "Seleccionamos y verificamos cuidadosamente a los huéspedes para mantener los estándares de calidad y garantizar estancias respetuosas.",
      },
      {
        q: "¿Cómo protegéis el apartamento frente a daños?",
        a: "Operamos con supervisión continua, limpieza profesional, inspecciones regulares y medidas de protección diseñadas para mantener el apartamento seguro y bien cuidado.",
      },
      {
        q: "¿Se limpia y mantiene el apartamento con regularidad?",
        a: "Sí. El apartamento se limpia de forma profesional y se supervisa con frecuencia para mantener su estado y su presentación.",
      },
      {
        q: "¿Podéis ayudar si mi apartamento aún no está listo?",
        a: "Por supuesto. Podemos ayudarte con el amueblado, la decoración, las mejoras y la preparación para dejar el apartamento listo para una gestión profesional.",
      },
      {
        q: "¿Cuánto dura el acuerdo de colaboración?",
        a: "La duración del acuerdo depende del apartamento y de las preferencias del propietario. Siempre que es posible, apostamos por colaboraciones estables y a largo plazo.",
      },
      {
        q: "¿Con qué rapidez puedo recibir una propuesta de alquiler?",
        a: "Normalmente en un plazo de 24 a 48 horas tras revisar los datos de tu apartamento.",
      },
    ],

    ctaLabel: "Empieza ahora",
    ctaTitle: ["Haz que tu apartamento", "genere valor", "sin estrés"],
    ctaPara:
      "Cuéntanos cómo es tu propiedad y recibe una propuesta de alquiler profesional adaptada a tu apartamento.",
    ctaWhatsapp: "Escríbenos por WhatsApp →",
    ctaChecklist: ["Sin compromiso", "Evaluación gratuita", "Propuesta en 24–48 h"],
    thankYouTitle: "Gracias.",
    thankYouText:
      "Revisaremos tu apartamento y te enviaremos una propuesta a medida en un plazo de 24 a 48 horas.",
    fieldName: "Tu nombre",
    fieldCity: "Ciudad",
    fieldPropertyType: "Tipo de propiedad",
    selectType: "Selecciona el tipo",
    propertyTypeOptions: ["Apartamento", "Estudio", "Casa / Villa", "Otro"],
    fieldRooms: "Número de habitaciones",
    selectRooms: "Selecciona las habitaciones",
    submitButton: "Obtener mi propuesta →",
    footerMicrocopy:
      "Gestión profesional de apartamentos centrada en la estabilidad, el cuidado del inmueble y la tranquilidad de los propietarios.",
  },

  nl: {
    heroTitle: ["Uw appartement", "Onze verantwoordelijkheid"],
    heroSubtitle: ["Uw vermogen in vertrouwde handen", "Gegarandeerde huur, nul stress"],
    heroCta: "Vraag een gratis voorstel aan →",
    heroTrust: "Geverifieerde gasten  •  Professioneel onderhoud  •  Volledig beheer",

    peaceLabel: "Gemoedsrust",
    peaceTitle: ["Een appartement verhuren", "hoeft niet stresserend te zijn"],
    peaceBullets: [
      "Gegarandeerde maandelijkse betalingen",
      "Geen communicatie met gasten of operationele stress",
      "Regelmatige professionele schoonmaak en onderhoud",
      "Zorgvuldig geselecteerde en geverifieerde gasten",
      "Uw appartement wordt voortdurend opgevolgd en verzorgd",
      "Bescherming tegen schade en professioneel toezicht",
    ],
    quoteLabel: "Wat eigenaren ons vertellen",
    quote: "“We geven gewoon de sleutels af en weten dat het appartement in goede handen is.”",

    howLabel: "Hoe het werkt",
    howTitle: "Een eenvoudig en betrouwbaar proces",
    howSteps: [
      {
        title: "We evalueren uw appartement",
        text: "We bekijken uw eigendom en stellen een voorstel op maat op, gebaseerd op de ligging en het potentieel.",
      },
      {
        title: "We bereiden alles voor",
        text: "Indien nodig helpen we het appartement op te knappen, in te richten of te stylen om het klaar te maken voor professioneel beheer.",
      },
      {
        title: "We nemen de volledige verantwoordelijkheid op ons",
        text: "Van gasten en schoonmaak tot onderhoud en dagelijkse werking — wij regelen alles, terwijl u een vaste maandelijkse huur ontvangt.",
      },
    ],

    benefitsLabel: "Wat u krijgt",
    benefitsTitle: ["Alles professioneel", "beheerd"],
    benefits: [
      {
        title: "Gegarandeerde maandelijkse huur",
        text: "Ontvang vaste maandelijkse betalingen met regelmaat en voorspelbaarheid.",
      },
      {
        title: "Geverifieerde & geselecteerde gasten",
        text: "We screenen gasten zorgvuldig om respectvolle verblijven en een goede verzorging van uw appartement te garanderen.",
      },
      {
        title: "Schoonmaak & onderhoud",
        text: "Uw appartement wordt professioneel schoongemaakt, geïnspecteerd en regelmatig onderhouden om in uitstekende staat te blijven.",
      },
      {
        title: "Bescherming tegen schade",
        text: "We werken met beschermingsmaatregelen en toezicht om risico's te beperken en uw eigendom te beschermen.",
      },
      {
        title: "Volledige gemoedsrust",
        text: "Geen operationele stress, geen problemen midden in de nacht, geen dagelijkse beheertaken.",
      },
      {
        title: "Langdurige zorg voor uw eigendom",
        text: "Regelmatige inspecties, professionele schoonmaak en proactief onderhoud houden uw appartement na verloop van tijd in uitstekende staat.",
      },
    ],

    improveBeforeTag: "Voor",
    improveAfterTag: "Na",
    improveBeforeAlt: "Een ALUGA-appartement vóór de professionele voorbereiding",
    improveAfterAlt: "Hetzelfde ALUGA-appartement na de professionele voorbereiding",
    improveLabel: "Appartement opwaarderen",
    improveTitle: ["Nog niet klaar?", "Daar helpen we u mee."],
    improvePara:
      "Sommige appartementen hebben veel potentieel, maar hebben nog wat werk nodig om hun maximale waarde te bereiken. We helpen eigenaren om hun eigendom professioneel en kostenefficiënt te renoveren, in te richten en te decoreren.",
    improveBullets: [
      "Verbeteringen en opwaardering van het interieur",
      "Ondersteuning bij meubilair en decoratie",
      "Moderne styling, klaar voor gasten",
      "Geoptimaliseerde indelingen voor betere prestaties",
      "Kostenefficiënt, professioneel advies",
    ],
    improveClosing:
      "Een goed voorbereid appartement trekt betere gasten aan, presteert beter en behoudt zijn waarde na verloop van tijd.",

    trustLabel: "Waarom eigenaren ons vertrouwen",
    trustPoints: [
      {
        title: "5-sterrennormen voor gasten",
        text: "Professionele gastvrijheid en nauwgezette zorg voor het appartement.",
      },
      {
        title: "Zorgvuldig beheerde eigendommen",
        text: "Elk appartement wordt beheerd met aandacht en toezicht.",
      },
      {
        title: "100% door ons geregeld",
        text: "Eigenaren bemoeien zich nooit met de dagelijkse werking.",
      },
    ],

    ownersLabel: "Voor wie",
    ownersTitle: ["Gemaakt voor eigenaren", "die betrouwbaarheid willen"],
    ownerTypes: [
      {
        title: "Drukbezette professionals",
        text: "Geniet van een betrouwbare maandelijkse huur zonder u bezig te houden met gasten, onderhoud of dagelijkse operationele problemen.",
      },
      {
        title: "Vastgoedinvesteerders",
        text: "Een zorgeloze verhuuroplossing voor eigenaren die stabiliteit, professionaliteit en langdurige zorg voor hun eigendom waarderen.",
      },
      {
        title: "Eigenaren die het traditionele verhuren beu zijn",
        text: "Vermijd onbetrouwbare huurders, late betalingen en verwaarlozing van uw eigendom met geverifieerde gasten, professionele schoonmaak en voortdurend toezicht.",
      },
    ],

    faqLabel: "Vragen",
    faqTitle: "Veelgestelde vragen",
    faqs: [
      {
        q: "Hoe werkt het model met vaste huur?",
        a: "We huren uw appartement rechtstreeks voor een vast maandbedrag en beheren het zelf professioneel. U ontvangt een voorspelbare huur zonder u bezig te houden met gasten of de dagelijkse werking.",
      },
      {
        q: "Ontvang ik nog huur als het appartement leeg staat?",
        a: "Ja. Uw maandelijkse betaling ligt vast volgens onze overeenkomst en is niet afhankelijk van de bezetting.",
      },
      {
        q: "Wie verblijft er in het appartement?",
        a: "We selecteren en verifiëren gasten zorgvuldig om de kwaliteitsnormen te bewaken en respectvolle verblijven te garanderen.",
      },
      {
        q: "Hoe beschermt u het appartement tegen schade?",
        a: "We werken met voortdurend toezicht, professionele schoonmaak, regelmatige inspecties en beschermingsmaatregelen om het appartement veilig en goed onderhouden te houden.",
      },
      {
        q: "Wordt het appartement regelmatig schoongemaakt en onderhouden?",
        a: "Ja. Het appartement wordt professioneel schoongemaakt en regelmatig opgevolgd om de staat en presentatie te behouden.",
      },
      {
        q: "Kunt u helpen als mijn appartement nog niet klaar is?",
        a: "Absoluut. We kunnen helpen met de inrichting, decoratie, verbeteringen en voorbereiding om het appartement klaar te maken voor professioneel beheer.",
      },
      {
        q: "Hoe lang loopt de samenwerkingsovereenkomst?",
        a: "De duur van de overeenkomst hangt af van het appartement en de voorkeuren van de eigenaar. We richten ons waar mogelijk op stabiele en langdurige samenwerkingen.",
      },
      {
        q: "Hoe snel kan ik een huurvoorstel ontvangen?",
        a: "Doorgaans binnen 24 tot 48 uur nadat we de gegevens van uw appartement hebben bekeken.",
      },
    ],

    ctaLabel: "Aan de slag",
    ctaTitle: ["Laat uw appartement", "waarde genereren", "zonder de stress"],
    ctaPara:
      "Vertel ons over uw eigendom en ontvang een professioneel huurvoorstel op maat van uw appartement.",
    ctaWhatsapp: "Stuur ons een bericht op WhatsApp →",
    ctaChecklist: ["Vrijblijvend", "Gratis evaluatie", "Voorstel binnen 24–48 u"],
    thankYouTitle: "Bedankt.",
    thankYouText:
      "We bekijken uw appartement en sturen u binnen 24 tot 48 uur een voorstel op maat.",
    fieldName: "Uw naam",
    fieldCity: "Stad",
    fieldPropertyType: "Type eigendom",
    selectType: "Kies een type",
    propertyTypeOptions: ["Appartement", "Studio", "Huis / Villa", "Andere"],
    fieldRooms: "Aantal kamers",
    selectRooms: "Kies het aantal kamers",
    submitButton: "Vraag mijn voorstel aan →",
    footerMicrocopy:
      "Professioneel appartementbeheer gericht op stabiliteit, zorg voor uw eigendom en gemoedsrust voor eigenaren.",
  },
} as const;

// ── small line icons (calm, premium) ──
const iconProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const benefitIcons = [
  (
    <svg key="b0" {...iconProps}>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 10v4M18 10v4" />
    </svg>
  ),
  (
    <svg key="b1" {...iconProps}>
      <path d="M12 3 4 6v5c0 5 3.4 8 8 10 4.6-2 8-5 8-10V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  (
    <svg key="b2" {...iconProps}>
      <path d="M12 3v4M5.6 5.6l2.8 2.8M3 12h4M9.5 9.5 4 21l11.5-5.5" />
      <path d="m13.5 6.5 4 4 2-2a2.8 2.8 0 0 0-4-4l-2 2Z" />
    </svg>
  ),
  (
    <svg key="b3" {...iconProps}>
      <path d="M12 3 4 6v5c0 5 3.4 8 8 10 4.6-2 8-5 8-10V6l-8-3Z" />
    </svg>
  ),
  (
    <svg key="b4" {...iconProps}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1 6 6 0 1 0 22 14a0.8 0.8 0 0 0-1-1 4.5 4.5 0 0 1-5.2-5.2 0.8 0.8 0 0 0-1-1A7 7 0 0 0 11 20Z" />
    </svg>
  ),
  (
    <svg key="b5" {...iconProps}>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5 10.5V20h14v-9.5" />
      <path d="m9.3 14.6 1.9 1.9 3.5-3.8" />
    </svg>
  ),
];

const ownerTypeIcons = [
  (
    <svg key="o0" {...iconProps}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12.5h18" />
    </svg>
  ),
  (
    <svg key="o1" {...iconProps}>
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h.01M15 17h.01" />
    </svg>
  ),
  (
    <svg key="o2" {...iconProps}>
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="m10.5 12.5 8-8" />
      <path d="m16.5 6.5 2.5 2.5M14 9l2.5 2.5" />
    </svg>
  ),
];

const stepNumbers = ["01", "02", "03"];

export default function ForOwnersPage() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Navbar />
      <main>

        {/* ── HERO — editorial card (matches homepage proportions) ── */}
        <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
          <video
            src="/images/Hero.mp4"
            autoPlay loop muted playsInline
            poster="/images/hero-poster.jpg"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "rgba(36,38,43,0.45)" }} />
          <div className="relative z-10 text-center px-6 w-full">
            <div
              className="inline-block bg-[#f2ecdc] px-9 py-11 md:px-16 md:py-12 max-w-2xl w-full"
              style={{ boxShadow: "0 24px 72px rgba(0,0,0,0.22)", borderRadius: "4px" }}
            >
              <h1 className="text-display-lg text-[#24262B] mb-7 leading-[1.05] uppercase tracking-tight">
                {t.heroTitle[0]}<br />{t.heroTitle[1]}
              </h1>
              <p className="text-base font-medium tracking-wide mb-9 max-w-sm mx-auto leading-relaxed" style={{ color: "#394b33" }}>
                {t.heroSubtitle[0]}<br />{t.heroSubtitle[1]}
              </p>
              <a href="#proposal-form" className="btn-primary">
                {t.heroCta}
              </a>
              <p className="text-[0.68rem] tracking-[0.06em] text-[#5C3A28]/45 mt-7">
                {t.heroTrust}
              </p>
            </div>
          </div>
        </section>

        {/* ── PEACE OF MIND — cream, reassurance + image quote ── */}
        <section className="section-spacing-lg bg-[#f2ecdc]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 items-center">
              <FadeUp>
                <p className="section-label mb-10">{t.peaceLabel}</p>
                <h2 className="text-display-lg text-[#24262B] mb-12">
                  {t.peaceTitle[0]}<br />{t.peaceTitle[1]}
                </h2>
                <div className="space-y-6">
                  {t.peaceBullets.map((item) => (
                    <div key={item} className="flex items-start gap-4">
                      <svg
                        width="21" height="21" viewBox="0 0 24 24" fill="none"
                        stroke="#394b33" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                        className="flex-shrink-0 mt-0.5"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="m8.5 12 2.5 2.5 4.5-5" />
                      </svg>
                      <p className="text-[1.0625rem] text-[#5C3A28] leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </FadeUp>

              <FadeUp delay={200}>
                <div
                  className="relative overflow-hidden card-hover"
                  style={{ borderRadius: "4px", aspectRatio: "4/5" }}
                >
                  <Image
                    src="/images/Funishe.png"
                    alt="A calm, professionally managed ALUGA apartment in Barcelona"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 45vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(36,38,43,0.9) 0%, rgba(36,38,43,0.25) 55%, transparent 100%)" }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-10 md:p-12">
                    <p className="section-label mb-6" style={{ color: "rgba(242,236,220,0.5)" }}>{t.quoteLabel}</p>
                    <p className="text-2xl md:text-[1.7rem] leading-snug" style={{ color: "#f2ecdc" }}>
                      {t.quote}
                    </p>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS — green ── */}
        <section className="section-spacing-lg bg-[#394b33]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <FadeUp>
              <p className="section-label text-[#f2ecdc]/45 mb-10 text-center">{t.howLabel}</p>
              <h2 className="text-display-lg text-[#f2ecdc] mb-20 max-w-xl mx-auto text-center">
                {t.howTitle}
              </h2>
            </FadeUp>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: "rgba(242,236,220,0.1)" }}>
              {t.howSteps.map((step, i) => (
                <FadeUp key={stepNumbers[i]} delay={i * 150}>
                  <div className="p-11 md:p-16 card-hover-dark group h-full" style={{ background: "#394b33" }}>
                    <p className="text-[6.5rem] leading-none select-none mb-8 transition-colors duration-500 group-hover:text-[rgba(242,236,220,0.2)]"
                       style={{ fontFamily: "'Chillax', sans-serif", fontWeight: 700, color: "rgba(242,236,220,0.08)" }}>
                      {stepNumbers[i]}
                    </p>
                    <h3 className="text-2xl text-[#f2ecdc] mb-5 tracking-tight">{step.title}</h3>
                    <p className="text-[0.95rem] leading-relaxed" style={{ color: "rgba(242,236,220,0.72)" }}>{step.text}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── BENEFITS — cream, icons + image tile ── */}
        <section className="section-spacing-lg bg-[#f2ecdc]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <FadeUp>
              <p className="section-label mb-10">{t.benefitsLabel}</p>
              <h2 className="text-display-lg text-[#24262B] mb-20">
                {t.benefitsTitle[0]}<br />{t.benefitsTitle[1]}
              </h2>
            </FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
              {t.benefits.map((item, i) => (
                <FadeUp key={item.title} delay={i * 80}>
                  <div className="p-10 md:p-12 group card-hover-mocha h-full" style={{ background: "rgba(112,100,91,0.13)", borderRadius: "4px" }}>
                    <div className="mb-8" style={{ color: "#394b33" }}>{benefitIcons[i]}</div>
                    <h3 className="text-[1.35rem] font-medium text-[#24262B] mb-4 tracking-tight">{item.title}</h3>
                    <p className="text-[0.95rem] text-[#5C3A28] leading-relaxed">{item.text}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── APARTMENT IMPROVEMENT — warm, aligned images + copy ── */}
        <section className="section-spacing-lg bg-[#e8e0d0]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
              <FadeUp>
                <div className="grid grid-cols-1 gap-5">
                  {[
                    {
                      tag: t.improveBeforeTag,
                      alt: t.improveBeforeAlt,
                      images: [1, 2, 3, 4].map((n) => `/images/rooms/Before${n}.JPG`),
                    },
                    {
                      tag: t.improveAfterTag,
                      alt: t.improveAfterAlt,
                      images: Array.from({ length: 5 }, (_, k) => `/images/rooms/Room 3-${k + 1}.jpg`),
                    },
                  ].map((block) => (
                    <div key={block.tag} className="relative overflow-hidden" style={{ borderRadius: "4px", aspectRatio: "16/9" }}>
                      <RoomCarousel images={block.images} alt={block.alt} />
                      <span
                        className="absolute top-4 left-4 z-20 pointer-events-none text-[0.6rem] font-medium tracking-[0.18em] uppercase px-3 py-1.5"
                        style={{ background: "rgba(36,38,43,0.55)", color: "#f2ecdc", borderRadius: "3px", backdropFilter: "blur(4px)" }}
                      >
                        {block.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </FadeUp>

              <FadeUp delay={150}>
                <p className="section-label mb-10">{t.improveLabel}</p>
                <h2 className="text-display-md text-[#24262B] mb-8">
                  {t.improveTitle[0]}<br />{t.improveTitle[1]}
                </h2>
                <p className="text-[1.0625rem] text-[#5C3A28] leading-relaxed mb-10 max-w-md">
                  {t.improvePara}
                </p>
                <div className="space-y-5 mb-10">
                  {t.improveBullets.map((item) => (
                    <div key={item} className="flex items-start gap-4">
                      <div className="w-5 h-px mt-3.5 flex-shrink-0" style={{ background: "#5C3A28" }} />
                      <p className="text-[1.0625rem] text-[#5C3A28] leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[1.0625rem] text-[#24262B] leading-relaxed max-w-md font-medium">
                  {t.improveClosing}
                </p>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* ── TRUST — green, credibility ── */}
        <section className="section-spacing-lg bg-[#394b33]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <FadeUp>
              <p className="section-label text-[#f2ecdc]/45 mb-16 text-center">{t.trustLabel}</p>
            </FadeUp>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
              {t.trustPoints.map((item, i) => (
                <FadeUp key={item.title} delay={i * 120}>
                  <div className="text-center px-4">
                    <div className="w-10 h-px mb-8 mx-auto" style={{ background: "rgba(242,236,220,0.35)" }} />
                    <h3 className="text-[1.7rem] md:text-[1.85rem] text-[#f2ecdc] mb-5 tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[0.95rem] leading-relaxed" style={{ color: "rgba(242,236,220,0.72)" }}>{item.text}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── OWNER TYPES — cream, icons ── */}
        <section className="section-spacing-lg bg-[#f2ecdc]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <FadeUp>
              <p className="section-label mb-10 text-center">{t.ownersLabel}</p>
              <h2 className="text-display-md text-[#24262B] mb-20 text-center">
                {t.ownersTitle[0]}<br />{t.ownersTitle[1]}
              </h2>
            </FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6">
              {t.ownerTypes.map((item, i) => (
                <FadeUp key={item.title} delay={i * 100}>
                  <div className="p-11 md:p-12 card-hover-mocha group h-full" style={{ background: "rgba(112,100,91,0.13)", borderRadius: "4px" }}>
                    <div className="mb-8" style={{ color: "#5C3A28" }}>{ownerTypeIcons[i]}</div>
                    <h3 className="text-2xl font-medium text-[#24262B] mb-5 tracking-tight">{item.title}</h3>
                    <p className="text-[0.95rem] text-[#5C3A28] leading-relaxed">{item.text}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ — warm ── */}
        <section className="section-spacing-lg bg-[#e8e0d0]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="max-w-3xl mx-auto">
              <FadeUp>
                <p className="section-label mb-5">{t.faqLabel}</p>
                <h2 className="text-display-md text-[#24262B] mb-16">{t.faqTitle}</h2>
              </FadeUp>
              <div>
                {t.faqs.map((faq, i) => (
                  <details key={i} className="group py-8 md:py-9 cursor-pointer faq-item-light px-3"
                           style={{ borderTop: "1px solid rgba(92,58,40,0.14)" }}>
                    <summary className="flex items-center justify-between list-none gap-6">
                      <span className="text-lg md:text-xl font-medium text-[#24262B] tracking-tight">{faq.q}</span>
                      <span className="flex-shrink-0 w-5 h-5 relative transition-transform duration-300 group-open:rotate-90">
                        <span className="absolute top-1/2 left-0 w-full h-px bg-[#24262B] -translate-y-1/2" />
                        <span className="absolute top-0 left-1/2 h-full w-px bg-[#24262B] -translate-x-1/2 transition-all duration-300 group-open:opacity-0" />
                      </span>
                    </summary>
                    <p className="text-[0.95rem] text-[#5C3A28] leading-relaxed mt-5 max-w-2xl">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FINAL CTA + FORM — green, minimal ── */}
        <section id="proposal-form" className="section-spacing-lg bg-[#394b33]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28">
              <FadeUp>
                <p className="section-label text-[#f2ecdc]/45 mb-10">{t.ctaLabel}</p>
                <h2 className="text-display-lg text-[#f2ecdc] mb-8 leading-[1.08]">
                  {t.ctaTitle[0]}<br />{t.ctaTitle[1]}<br />{t.ctaTitle[2]}
                </h2>
                <p className="text-[1.0625rem] leading-relaxed max-w-sm" style={{ color: "rgba(242,236,220,0.72)" }}>
                  {t.ctaPara}
                </p>
                <div className="mt-12">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cream btn-lg"
                  >
                    {t.ctaWhatsapp}
                  </a>
                </div>
                <div className="mt-14 space-y-5">
                  {t.ctaChecklist.map((item) => (
                    <div key={item} className="flex items-center gap-4">
                      <div className="w-5 h-px" style={{ background: "rgba(242,236,220,0.4)" }} />
                      <p className="text-sm" style={{ color: "rgba(242,236,220,0.6)" }}>{item}</p>
                    </div>
                  ))}
                </div>
              </FadeUp>

              <FadeUp delay={200}>
                {submitted ? (
                  <div className="flex flex-col items-start justify-center h-full">
                    <div className="w-12 h-px mb-8" style={{ background: "rgba(242,236,220,0.35)" }} />
                    <h3 className="text-3xl text-[#f2ecdc] mb-5 tracking-tight">{t.thankYouTitle}</h3>
                    <p className="text-[0.95rem] leading-relaxed max-w-xs" style={{ color: "rgba(242,236,220,0.72)" }}>
                      {t.thankYouText}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-9">
                    {[
                      { name: "name", label: t.fieldName, type: "text" },
                      { name: "city", label: t.fieldCity, type: "text" },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="section-label text-[#f2ecdc]/45 mb-3 block">{field.label}</label>
                        <input type={field.type} name={field.name} required className="input-minimal" />
                      </div>
                    ))}
                    <div>
                      <label className="section-label text-[#f2ecdc]/45 mb-3 block">{t.fieldPropertyType}</label>
                      <select name="propertyType" required className="input-minimal appearance-none">
                        <option value="">{t.selectType}</option>
                        {t.propertyTypeOptions.map((o, i) => (
                          <option key={i} value={copy.en.propertyTypeOptions[i].toLowerCase()}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="section-label text-[#f2ecdc]/45 mb-3 block">{t.fieldRooms}</label>
                      <select name="rooms" required className="input-minimal appearance-none">
                        <option value="">{t.selectRooms}</option>
                        {["1", "2", "3", "4", "5+"].map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                    <div className="pt-6">
                      <button type="submit" className="btn-cream btn-lg w-full justify-center">
                        {t.submitButton}
                      </button>
                    </div>
                  </form>
                )}
              </FadeUp>
            </div>

            <FadeUp delay={120}>
              <p className="text-center text-xs tracking-wide mt-24 max-w-xl mx-auto leading-relaxed"
                 style={{ color: "rgba(242,236,220,0.45)" }}>
                {t.footerMicrocopy}
              </p>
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
