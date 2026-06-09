"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

const copy = {
  en: {
    label: "404",
    heading: "Page not found",
    description: "The page you're looking for doesn't exist.",
    backHome: "Back to home →",
  },
  es: {
    label: "404",
    heading: "Página no encontrada",
    description: "La página que buscas no existe.",
    backHome: "Volver al inicio →",
  },
  nl: {
    label: "404",
    heading: "Pagina niet gevonden",
    description: "De pagina die je zoekt bestaat niet.",
    backHome: "Terug naar home →",
  },
} as const;

export default function NotFoundContent() {
  const { lang } = useLanguage();
  const t = copy[lang];

  return (
    <main className="min-h-screen bg-[#f2ecdc] flex flex-col items-center justify-center px-6 text-center">
      <p className="section-label mb-8" style={{ color: "rgba(172,147,118,0.4)" }}>{t.label}</p>
      <h1 className="text-display-xl text-[#24262B] mb-6">{t.heading}</h1>
      <p className="text-[#AC9376] text-lg mb-12 max-w-sm">{t.description}</p>
      <Link href="/" className="btn-primary">{t.backHome}</Link>
    </main>
  );
}
