import type { Metadata } from "next";

const BASE_URL = "https://alugahomes.com";

export const metadata: Metadata = {
  title: "Contact ALUGA — Furnished Rooms & Property Management Barcelona",
  description:
    "Questions about renting a furnished room or listing your Barcelona property? Email contact@alugahomes.com and the ALUGA team will get back to you fast.",
  alternates: { canonical: `${BASE_URL}/contact` },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/contact`,
    title: "Contact ALUGA — Furnished Rooms in Barcelona",
    description:
      "Questions about our rooms or property management in Barcelona? Reach the ALUGA team via email or our contact form.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "ALUGA — Barcelona" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact ALUGA — Furnished Rooms in Barcelona",
    description:
      "Reach the ALUGA team about a room or property in Barcelona.",
    images: ["/og.png"],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${BASE_URL}/contact` },
      ],
    },
    {
      "@type": "ContactPage",
      url: `${BASE_URL}/contact`,
      name: "Contact ALUGA",
      mainEntity: {
        "@type": "Organization",
        name: "ALUGA",
        email: "contact@alugahomes.com",
        url: BASE_URL,
        areaServed: "Barcelona, Spain",
      },
    },
  ],
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  );
}
