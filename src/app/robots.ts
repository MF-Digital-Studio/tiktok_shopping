import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/analytics";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Yasal sayfa aramada çıkmasın.
      disallow: [
        "/tasarim-5/gizlilik",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
