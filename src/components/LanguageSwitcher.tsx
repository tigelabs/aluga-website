"use client";

import { LOCALES, LOCALE_NAMES, LOCALE_LABELS, useLanguage } from "@/lib/i18n";

export default function LanguageSwitcher({ solid }: { solid: boolean }) {
  const { lang, setLang, t } = useLanguage();

  const activeColor = solid ? "#394b33" : "#f2ecdc";
  const idleColor = solid ? "#5C3A28" : "rgba(242,236,220,0.65)";
  const dividerColor = solid ? "rgba(92,58,40,0.3)" : "rgba(242,236,220,0.35)";

  return (
    <div
      className="flex items-center gap-1.5"
      role="group"
      aria-label={t.a11y.chooseLanguage}
    >
      {LOCALES.map((locale, i) => {
        const active = locale === lang;
        return (
          <span key={locale} className="flex items-center gap-1.5">
            {i > 0 && (
              <span
                aria-hidden
                style={{ color: dividerColor, fontSize: "0.6rem" }}
              >
                ·
              </span>
            )}
            <button
              type="button"
              onClick={() => setLang(locale)}
              title={LOCALE_NAMES[locale]}
              aria-pressed={active}
              className="transition-colors duration-300"
              style={{
                fontSize: "0.62rem",
                fontWeight: active ? 700 : 500,
                letterSpacing: "0.1em",
                color: active ? activeColor : idleColor,
                opacity: active ? 1 : 0.85,
              }}
            >
              {LOCALE_LABELS[locale]}
            </button>
          </span>
        );
      })}
    </div>
  );
}
