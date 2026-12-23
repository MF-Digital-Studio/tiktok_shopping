import type { MetadataRoute } from "next";
import { blog } from "@/content/site";
import { SITE_URL } from "@/lib/analytics";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/blog` },
    ...blog.posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated })),
  ];
}
