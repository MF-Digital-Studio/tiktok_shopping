import type { MetadataRoute } from "next";
import { blog } from "@/content/site";
import { SITE_URL } from "@/lib/analytics";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/tasarim-5` },
    { url: `${SITE_URL}/tasarim-5/blog` },
    ...blog.posts.map((p) => ({ url: `${SITE_URL}/tasarim-5/blog/${p.slug}` })),
  ];
}
