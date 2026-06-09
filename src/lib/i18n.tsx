"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// Supported locales. `nl` is Dutch (Flemish) — surfaced in the UI as "BE" (Belgium).
export const LOCALES = ["en", "es", "nl"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

// Short codes shown in the navbar switcher.
export const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  nl: "BE",
};

// Full names (used for accessibility / titles).
export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  nl: "Nederlands (België)",
};

// Translation dictionary. Add new namespaces here as more of the site is
// translated — components read strings via `t.<namespace>.<key>`.
const dictionary = {
  en: {
    nav: {
      home: "Home",
      rooms: "Rooms",
      owners: "For Owners",
      faq: "FAQ",
      contact: "Contact",
    },
    cta: {
      viewRooms: "View Rooms",
    },
    a11y: {
      toggleMenu: "Toggle menu",
      chooseLanguage: "Choose language",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      rooms: "Habitaciones",
      owners: "Para Propietarios",
      faq: "FAQ",
      contact: "Contacto",
    },
    cta: {
      viewRooms: "Ver Habitaciones",
    },
    a11y: {
      toggleMenu: "Abrir menú",
      chooseLanguage: "Elegir idioma",
    },
  },
  nl: {
    nav: {
      home: "Home",
      rooms: "Kamers",
      owners: "Voor Eigenaren",
      faq: "FAQ",
      contact: "Contact",
    },
    cta: {
      viewRooms: "Bekijk Kamers",
    },
    a11y: {
      toggleMenu: "Menu openen",
      chooseLanguage: "Taal kiezen",
    },
  },
} as const;

export type Translation = (typeof dictionary)[Locale];

type LanguageContextValue = {
  lang: Locale;
  setLang: (lang: Locale) => void;
  t: Translation;
};

const STORAGE_KEY = "aluga-lang";

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLocale(value: string | null): value is Locale {
  return value !== null && (LOCALES as readonly string[]).includes(value);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Start from the default so server and first client render agree, then
  // hydrate the stored preference after mount.
  const [lang, setLangState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) {
      setLangState(stored);
      document.documentElement.lang = stored;
    }
  }, []);

  const setLang = (next: Locale) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors (private mode, etc.)
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionary[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
