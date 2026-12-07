import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/checkin/", "/checkout/"],
      },
    ],
    sitemap: "https://alugahomes.com/sitemap.xml",
    host: "https://alugahomes.com",
  };
}
