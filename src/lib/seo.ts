// Alt sayfalar openGraph verip kök ayarları ezdiği için ortak alanlar burada.
export function openGraph(opts: {
  url: string;
  title: string;
  description?: string;
  type?: "website" | "article";
}) {
  return {
    type: opts.type ?? "website",
    locale: "tr_TR",
    siteName: "TikTok Shop Ajans",
    url: opts.url,
    title: opts.title,
    ...(opts.description ? { description: opts.description } : {}),
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "TikTok Shop Ajans" }],
  };
}
