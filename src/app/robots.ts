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
    sitemap: "https://www.aluga.es/sitemap.xml",
    host: "https://www.aluga.es",
  };
}
