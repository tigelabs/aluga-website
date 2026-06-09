"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

const copy = {
  en: {
    navLabel: "Check-out",
    eyebrowSibling: "Barcelona",
    heading: "Check-out instructions",
    subheading: "Thank you for staying with ALUGA",
    quickSummaryLabel: "Quick summary",
    checkoutTimeLabel: "Check-out time",
    checkoutTimeValue: "By 11:00",
    keysLabel: "Keys",
    keysValue: "Lock the door on your way out",
    lateCheckoutLabel: "Late check-out",
    lateCheckoutValue: "Ask us on WhatsApp",
    questionsLabel: "Questions?",
    questionsValue: "WhatsApp us",
    steps: [
      { title: "Leave your room clean", text: "Strip the bed and leave used towels in the bathroom. Throw away any rubbish and leave the room as you found it." },
      { title: "Take all your belongings", text: "Check all drawers, wardrobe, bathroom, and under the bed. We are not responsible for items left after check-out." },
      { title: "Lock up and return keys", text: "Lock your room door. Make sure the apartment front door is closed and locked behind you." },
      { title: "Final check", text: "Windows closed. Lights off. Kitchen clean if you used it." },
    ],
    reviewEyebrow: "One last thing",
    reviewHeading: "Enjoyed your stay?",
    reviewBody: "A review on Airbnb means the world to us — it takes 30 seconds and helps us grow.",
    reviewCta: "Leave a review on Airbnb →",
    goodbyeMain: "We hope you had a great stay.",
    goodbyeSub: "See you again soon.",
    goodbyeSign: "— ALUGA, Barcelona",
  },
  es: {
    navLabel: "Check-out",
    eyebrowSibling: "Barcelona",
    heading: "Instrucciones de salida",
    subheading: "Gracias por alojarte con ALUGA",
    quickSummaryLabel: "Resumen rápido",
    checkoutTimeLabel: "Hora de salida",
    checkoutTimeValue: "Antes de las 11:00",
    keysLabel: "Llaves",
    keysValue: "Cierra la puerta al salir",
    lateCheckoutLabel: "Salida tardía",
    lateCheckoutValue: "Consúltanos por WhatsApp",
    questionsLabel: "¿Preguntas?",
    questionsValue: "Escríbenos por WhatsApp",
    steps: [
      { title: "Deja tu habitación limpia", text: "Quita la ropa de cama y deja las toallas usadas en el baño. Tira la basura y deja la habitación como la encontraste." },
      { title: "Llévate todas tus pertenencias", text: "Revisa los cajones, el armario, el baño y debajo de la cama. No nos responsabilizamos de los objetos olvidados tras la salida." },
      { title: "Cierra con llave y devuelve las llaves", text: "Cierra la puerta de tu habitación con llave. Asegúrate de que la puerta principal del apartamento quede bien cerrada al salir." },
      { title: "Comprobación final", text: "Ventanas cerradas. Luces apagadas. Cocina limpia si la has utilizado." },
    ],
    reviewEyebrow: "Una última cosa",
    reviewHeading: "¿Disfrutaste tu estancia?",
    reviewBody: "Una reseña en Airbnb es muy valiosa para nosotros — solo lleva 30 segundos y nos ayuda a crecer.",
    reviewCta: "Deja una reseña en Airbnb →",
    goodbyeMain: "Esperamos que hayas tenido una estancia increíble.",
    goodbyeSub: "Hasta pronto.",
    goodbyeSign: "— ALUGA, Barcelona",
  },
  nl: {
    navLabel: "Check-out",
    eyebrowSibling: "Barcelona",
    heading: "Check-out instructies",
    subheading: "Bedankt voor je verblijf bij ALUGA",
    quickSummaryLabel: "Kort overzicht",
    checkoutTimeLabel: "Check-out tijd",
    checkoutTimeValue: "Voor 11:00",
    keysLabel: "Sleutels",
    keysValue: "Sluit de deur achter je",
    lateCheckoutLabel: "Late check-out",
    lateCheckoutValue: "Vraag het ons via WhatsApp",
    questionsLabel: "Vragen?",
    questionsValue: "Stuur ons een WhatsApp",
    steps: [
      { title: "Laat je kamer netjes achter", text: "Haal het beddengoed af en leg gebruikte handdoeken in de badkamer. Gooi al het afval weg en laat de kamer achter zoals je hem aantrof." },
      { title: "Neem al je spullen mee", text: "Controleer alle lades, de kledingkast, de badkamer en onder het bed. Wij zijn niet verantwoordelijk voor achtergelaten voorwerpen na check-out." },
      { title: "Sluit af en lever de sleutels in", text: "Sluit de deur van je kamer op slot. Zorg ervoor dat de voordeur van het appartement goed gesloten en vergrendeld is als je vertrekt." },
      { title: "Laatste controle", text: "Ramen dicht. Lichten uit. Keuken schoon als je die hebt gebruikt." },
    ],
    reviewEyebrow: "Nog een laatste ding",
    reviewHeading: "Heb je genoten van je verblijf?",
    reviewBody: "Een review op Airbnb betekent enorm veel voor ons — het duurt slechts 30 seconden en helpt ons groeien.",
    reviewCta: "Laat een review achter op Airbnb →",
    goodbyeMain: "We hopen dat je een geweldig verblijf hebt gehad.",
    goodbyeSub: "Tot de volgende keer.",
    goodbyeSign: "— ALUGA, Barcelona",
  },
} as const;

const stepNumbers = ["01", "02", "03", "04"] as const;

export default function CheckoutPage() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <main className="min-h-screen bg-[#f2ecdc]">
      <div className="bg-[#394b33] px-5 py-4 flex items-center justify-between">
        <Link href="/" className="logo text-lg" style={{ color: "#f2ecdc" }}>ALUGA</Link>
        <p className="section-label" style={{ color: "rgba(242,236,220,0.5)" }}>{t.navLabel}</p>
      </div>

      <div className="max-w-2xl mx-auto px-5 py-10 md:py-16">

        <div className="mb-10">
          <p className="section-label mb-3" style={{ color: "#394b33" }}>Barcelona</p>
          <h1 className="text-display-md text-[#24262B] mb-3">{t.heading}</h1>
          <p className="text-[#5C3A28] text-base">{t.subheading}</p>
        </div>

        {/* Quick card — green */}
        <div className="p-7 mb-12" style={{ background: "#394b33" }}>
          <p className="section-label text-[#f2ecdc]/40 mb-5">{t.quickSummaryLabel}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <p className="section-label text-[#f2ecdc]/40 mb-1">{t.checkoutTimeLabel}</p>
              <p className="text-sm text-[#f2ecdc]">{t.checkoutTimeValue}</p>
            </div>
            <div>
              <p className="section-label text-[#f2ecdc]/40 mb-1">{t.keysLabel}</p>
              <p className="text-sm text-[#f2ecdc]">{t.keysValue}</p>
            </div>
            <div>
              <p className="section-label text-[#f2ecdc]/40 mb-1">{t.lateCheckoutLabel}</p>
              <a href="https://wa.me/34611483131" target="_blank" rel="noopener noreferrer"
                 className="text-sm underline underline-offset-2" style={{ color: "rgba(242,236,220,0.7)" }}>
                {t.lateCheckoutValue}
              </a>
            </div>
            <div>
              <p className="section-label text-[#f2ecdc]/40 mb-1">{t.questionsLabel}</p>
              <a href="https://wa.me/34611483131" target="_blank" rel="noopener noreferrer"
                 className="text-sm underline underline-offset-2" style={{ color: "rgba(242,236,220,0.7)" }}>
                {t.questionsValue}
              </a>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-8 mb-16">
          {t.steps.map((step, i) => (
            <div key={stepNumbers[i]} className="pt-8 flex items-start gap-4"
                 style={{ borderTop: "1px solid rgba(92,58,40,0.15)" }}>
              <span className="text-5xl leading-none select-none flex-shrink-0 w-14 tracking-tight"
                    style={{ fontFamily: "'Chillax', sans-serif", fontWeight: 700, color: "rgba(92,58,40,0.15)" }}>
                {stepNumbers[i]}
              </span>
              <div>
                <h2 className="text-2xl font-medium text-[#24262B] mb-2 tracking-tight">{step.title}</h2>
                <p className="text-sm text-[#5C3A28] leading-relaxed">{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Review CTA — green */}
        <div className="p-8 mb-10 text-center" style={{ background: "#394b33" }}>
          <p className="section-label text-[#f2ecdc]/40 mb-3">{t.reviewEyebrow}</p>
          <h2 className="text-2xl font-medium text-[#f2ecdc] mb-3 tracking-tight">{t.reviewHeading}</h2>
          <p className="text-sm mb-6 max-w-xs mx-auto" style={{ color: "rgba(242,236,220,0.55)" }}>
            {t.reviewBody}
          </p>
          <a href="https://airbnb.com" target="_blank" rel="noopener noreferrer"
             className="btn-cream inline-flex">
            {t.reviewCta}
          </a>
        </div>

        {/* Goodbye */}
        <div className="text-center py-12" style={{ borderTop: "1px solid rgba(92,58,40,0.15)" }}>
          <p className="text-3xl font-medium text-[#24262B] mb-4 tracking-tight">
            {t.goodbyeMain}
          </p>
          <p className="text-xl text-[#5C3A28] mb-8"
             style={{ fontStyle: "italic" }}>
            {t.goodbyeSub}
          </p>
          <p className="text-xs tracking-widest uppercase" style={{ color: "rgba(92,58,40,0.3)" }}>
            {t.goodbyeSign}
          </p>
        </div>
      </div>
    </main>
  );
}
