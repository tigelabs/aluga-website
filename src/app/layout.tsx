import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const BASE_URL = "https://alugahomes.com";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2ecdc" },
    { media: "(prefers-color-scheme: dark)", color: "#394b33" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "ALUGA — Furnished Rooms for Rent in Barcelona",
    template: "%s | ALUGA Barcelona",
  },
  description:
    "Fully furnished private rooms in El Born, Barcelona. WiFi, utilities & weekly cleaning included. Minimum 31-day stays. Book instantly on Airbnb.",
  keywords: [
    "furnished rooms Barcelona",
    "rooms for rent Barcelona",
    "coliving Barcelona",
    "monthly rental Barcelona",
    "mid-term rental Barcelona",
    "El Born room rental",
    "habitaciones amuebladas Barcelona",
    "room Barcelona Airbnb",
    "furnished apartment Barcelona",
    "digital nomad Barcelona",
    "private room El Born",
  ],
  authors: [{ name: "ALUGA", url: BASE_URL }],
  creator: "ALUGA",
  publisher: "ALUGA",
  applicationName: "ALUGA",
  category: "Travel · Lodging",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_ES", "nl_BE"],
    url: BASE_URL,
    siteName: "ALUGA",
    title: "ALUGA — Furnished Rooms for Rent in Barcelona",
    description:
      "Fully furnished private rooms in El Born, Barcelona. WiFi, utilities & weekly cleaning included. Minimum 31-day stays.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "ALUGA — Barcelona" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ALUGA — Furnished Rooms for Rent in Barcelona",
    description:
      "Fully furnished private rooms in El Born, Barcelona. Mid-term stays from 31 days. All utilities included.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: BASE_URL,
    languages: {
      "en-US": BASE_URL,
      "x-default": BASE_URL,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "ALUGA",
      legalName: "ALUGA Homes",
      url: BASE_URL,
      logo: `${BASE_URL}/favicon.svg`,
      email: "contact@alugahomes.com",
      sameAs: ["https://www.airbnb.com/users/profile/1483367651286389333"],
    },
    {
      "@type": "LodgingBusiness",
      "@id": `${BASE_URL}/#business`,
      name: "ALUGA",
      url: BASE_URL,
      image: `${BASE_URL}/images/rooms/Room 1-1.jpg`,
      description:
        "Fully furnished private rooms for rent in El Born, Barcelona. Mid-term stays from 31 days with WiFi, utilities and weekly cleaning included.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Marquès de l'Argentera 13",
        addressLocality: "Barcelona",
        addressRegion: "El Born",
        postalCode: "08003",
        addressCountry: "ES",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 41.3838,
        longitude: 2.1858,
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5",
        bestRating: "5",
        reviewCount: "29",
      },
      priceRange: "€€",
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
        { "@type": "LocationFeatureSpecification", name: "Furnished rooms", value: true },
        { "@type": "LocationFeatureSpecification", name: "Utilities included", value: true },
        { "@type": "LocationFeatureSpecification", name: "Weekly cleaning", value: true },
      ],
      hasMap: "https://www.google.com/maps/search/?api=1&query=41.3838,2.1858",
      areaServed: [
        { "@type": "City", name: "Barcelona" },
      ],
      checkinTime: "15:00",
      checkoutTime: "11:00",
      petsAllowed: false,
      smokingAllowed: false,
      numberOfRooms: 3,
      parentOrganization: { "@id": `${BASE_URL}/#organization` },
      sameAs: [
        "https://www.airbnb.com/users/profile/1483367651286389333",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "ALUGA",
      inLanguage: "en",
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
