import type { Metadata } from "next";

const BASE_URL = "https://alugahomes.com";

export const metadata: Metadata = {
  title: "Guaranteed Rent & Professional Apartment Management in Barcelona",
  description:
    "Lease your Barcelona apartment to ALUGA for guaranteed monthly rent, verified guests, professional cleaning and maintenance, and complete peace of mind — your property in professional hands.",
  alternates: { canonical: `${BASE_URL}/for-owners` },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/for-owners`,
    title: "Guaranteed Rent · Professional Apartment Management | ALUGA",
    description:
      "Fixed monthly income, verified guests, and professional property care. ALUGA manages your Barcelona apartment with the standards of premium hospitality.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "ALUGA — Barcelona" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guaranteed Rent · Professional Apartment Management | ALUGA",
    description:
      "Guaranteed monthly rent, verified guests, and professional property care for Barcelona apartment owners.",
    images: ["/og.png"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "For Owners", item: `${BASE_URL}/for-owners` },
  ],
};

export default function ForOwnersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
