import Link from "next/link";
import { tiktokSans } from "../fonts";
import { openGraph } from "@/lib/seo";
import { blog } from "@/content/site";
import { En } from "../en";
import { SiteFooter, SiteHeader } from "../chrome";
import { PostCard } from "../post-card";
import { bodyFont, darkDots, display, sticker } from "../ui";

export const metadata = {
  title: "TikTok Shop Blog — Tüm rehberler",
  description:
    "TikTok Shop’ta marka olarak satış yapmak ve creator olarak komisyon kazanmak için kısa rehberler.",
  alternates: { canonical: "/blog" },
  openGraph: openGraph({
    url: "/blog",
    title: "TikTok Shop Blog — Tüm rehberler",
  }),
};

export default function BlogIndex() {
  return (
    <div
      className={`${tiktokSans.variable} ${bodyFont} flex min-h-screen flex-col bg-[#010101] text-[#FFFFFF]`}
    >
      <SiteHeader />
      <main className={`flex-1 overflow-x-clip [--sh:#FE2C55] ${darkDots}`}>
        <div className="mx-auto max-w-6xl px-5 py-14">
          <Link
            href="/"
            className="mb-8 inline-block text-sm font-bold underline decoration-[#25F4EE] decoration-4 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25F4EE]"
          >
            ← Ana sayfa
          </Link>
          <h1
            className={`${display} ${sticker} mb-10 block w-fit -rotate-1 bg-[#FE2C55] px-4 py-2 text-5xl shadow-[6px_6px_0_#FFFFFF] md:text-7xl`}
          >
            <En>{blog.title}</En>
          </h1>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {blog.posts.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
