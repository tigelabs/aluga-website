"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeUp from "@/components/FadeUp";
import { useLanguage } from "@/lib/i18n";

const copy = {
  en: {
    eyebrow: "Get in touch",
    heading1: "We're here",
    heading2: "to help",
    intro: "Whether you're looking for a room, have a property to rent, or just have a question.",
    emailLabel: "Email",
    emailNote: "Fastest response",
    locationLabel: "Location",
    submittedHeading: "Message received.",
    submittedBody: "We'll get back to you shortly, usually within a few hours.",
    fieldName: "Name",
    fieldEmail: "Email",
    fieldRole: "I am a",
    fieldMessage: "Message",
    selectPlaceholder: "Select one",
    optionGuest: "Guest looking for a room",
    optionOwner: "Property owner",
    optionOther: "Other",
    sendButton: "Send message →",
  },
  es: {
    eyebrow: "Contáctanos",
    heading1: "Estamos aquí",
    heading2: "para ayudarte",
    intro: "Tanto si buscas una habitación, tienes una propiedad para alquilar o simplemente tienes alguna pregunta.",
    emailLabel: "Correo electrónico",
    emailNote: "Respuesta más rápida",
    locationLabel: "Ubicación",
    submittedHeading: "Mensaje recibido.",
    submittedBody: "Te responderemos en breve, normalmente en pocas horas.",
    fieldName: "Nombre",
    fieldEmail: "Correo electrónico",
    fieldRole: "Soy",
    fieldMessage: "Mensaje",
    selectPlaceholder: "Selecciona una opción",
    optionGuest: "Huésped buscando habitación",
    optionOwner: "Propietario",
    optionOther: "Otro",
    sendButton: "Enviar mensaje →",
  },
  nl: {
    eyebrow: "Neem contact op",
    heading1: "We staan",
    heading2: "voor je klaar",
    intro: "Of je nu op zoek bent naar een kamer, een woning te verhuur hebt of gewoon een vraag hebt.",
    emailLabel: "E-mail",
    emailNote: "Snelste reactie",
    locationLabel: "Locatie",
    submittedHeading: "Bericht ontvangen.",
    submittedBody: "We nemen snel contact met je op, doorgaans binnen een paar uur.",
    fieldName: "Naam",
    fieldEmail: "E-mail",
    fieldRole: "Ik ben een",
    fieldMessage: "Bericht",
    selectPlaceholder: "Maak een keuze",
    optionGuest: "Gast op zoek naar een kamer",
    optionOwner: "Vastgoedeigenaar",
    optionOther: "Andere",
    sendButton: "Bericht versturen →",
  },
} as const;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { lang } = useLanguage();
  const t = copy[lang];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="section-spacing bg-[#f2ecdc]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

              {/* Left */}
              <FadeUp>
                <p className="section-label mb-8">{t.eyebrow}</p>
                <h1 className="text-display-lg text-[#24262B] mb-8">
                  {t.heading1}<br />{t.heading2}
                </h1>
                <p className="text-[#5C3A28] text-base leading-relaxed mb-12 max-w-sm">
                  {t.intro}
                </p>
                <div className="space-y-8">
                  {[
                    { label: t.emailLabel, value: "contact@alugahomes.com", href: "mailto:contact@alugahomes.com", note: t.emailNote },
                  ].map((c) => (
                    <div key={c.label}>
                      <p className="section-label mb-2">{c.label}</p>
                      <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined}
                         rel="noopener noreferrer"
                         className="text-base text-[#394b33] hover:text-[#24262B] transition-colors duration-200">
                        {c.value}
                      </a>
                      {c.note && <p className="text-xs text-[#5C3A28]/60 mt-1">{c.note}</p>}
                    </div>
                  ))}
                  <div>
                    <p className="section-label mb-2">{t.locationLabel}</p>
                    <p className="text-base text-[#5C3A28]">Barcelona, Spain</p>
                  </div>
                </div>
              </FadeUp>

              {/* Form */}
              <FadeUp delay={200}>
                {submitted ? (
                  <div className="flex flex-col justify-center h-full py-16">
                    <div className="w-12 h-px bg-[#394b33] mb-8" />
                    <h2 className="text-3xl font-medium text-[#24262B] mb-4 tracking-tight">{t.submittedHeading}</h2>
                    <p className="text-[#5C3A28] text-sm leading-relaxed">
                      {t.submittedBody}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {[{ name: "name", label: t.fieldName, type: "text" }, { name: "email", label: t.fieldEmail, type: "email" }].map((f) => (
                        <div key={f.name}>
                          <label className="section-label mb-2 block">{f.label}</label>
                          <input type={f.type} name={f.name} required
                            className="w-full bg-transparent text-[#24262B] px-4 py-3 text-sm outline-none transition-colors duration-200"
                            style={{ border: "1px solid rgba(92,58,40,0.2)" }} />
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="section-label mb-2 block">{t.fieldRole}</label>
                      <select name="type" required
                        className="w-full bg-transparent text-[#24262B] px-4 py-3 text-sm outline-none appearance-none"
                        style={{ border: "1px solid rgba(92,58,40,0.2)" }}>
                        <option value="">{t.selectPlaceholder}</option>
                        <option value="guest">{t.optionGuest}</option>
                        <option value="owner">{t.optionOwner}</option>
                        <option value="other">{t.optionOther}</option>
                      </select>
                    </div>
                    <div>
                      <label className="section-label mb-2 block">{t.fieldMessage}</label>
                      <textarea name="message" required rows={5}
                        className="w-full bg-transparent text-[#24262B] px-4 py-3 text-sm outline-none resize-none"
                        style={{ border: "1px solid rgba(92,58,40,0.2)" }} />
                    </div>
                    <button type="submit" className="btn-primary w-full justify-center">
                      {t.sendButton}
                    </button>
                  </form>
                )}
              </FadeUp>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
