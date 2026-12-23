import type { Metadata } from "next";
import { tiktokSans } from "./fonts";
import Link from "next/link";
import { blog, faq, hero, roles, type RoleKey } from "@/content/site";
import { ApplyHero } from "./apply-hero";
import { SiteFooter, SiteHeader } from "./chrome";
import { En } from "./en";
import { HomeContent } from "./home-content";
import { FaqArt } from "./faq-art";
import { PostCard } from "./post-card";
import { RoleExplainer } from "./role-explainer";
import { JsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/analytics";
import { brand } from "@/content/site";
import { bodyFont, darkDots, display, sticker } from "./ui";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Yalnızca bir tarafı ilgilendiren öğeler diğer seçimde gizlenir.
const onlyFor: Record<RoleKey, string> = {
  brand: "group-data-[view=creator]/home:hidden",
  creator: "group-data-[view=brand]/home:hidden",
};

export default function SertPalet() {
  return (
    <div
      className={`${tiktokSans.variable} ${bodyFont} min-h-screen bg-[#010101] text-[#FFFFFF]`}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: brand,
              inLanguage: "tr",
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.items.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ],
        }}
      />
      <section className="flex min-h-[100svh] flex-col [--sh:#010101]">
        <SiteHeader />

        <ApplyHero
          titleStart={hero.titleStart}
          titleEnd={hero.titleEnd}
          text={hero.text}
          brandCta={hero.brandCta}
          creatorCta={hero.creatorCta}
        />
      </section>

      <HomeContent>
      <main className={`overflow-x-clip border-t-2 border-[#FFFFFF]/30 [--sh:#FE2C55] ${darkDots}`}>
        <div className="mx-auto max-w-6xl px-5">
          <section id="nedir" className="py-16 group-data-[view=faq]/home:hidden">
            <RoleExplainer roles={roles} />
          </section>

          <section id="blog" className="border-t-2 border-[#FFFFFF]/30 py-16 group-data-[view=faq]/home:hidden">
            <h2
              className={`${display} ${sticker} mb-10 inline-block -rotate-1 bg-[#FE2C55] px-4 py-1 text-4xl shadow-[5px_5px_0_#FFFFFF] md:text-5xl`}
            >
              <En>{blog.title}</En>
            </h2>
            <div className="grid max-w-4xl gap-7 md:grid-cols-2">
              {blog.posts.map((post, i) => (
                <div key={post.slug} className={post.only && onlyFor[post.only]}>
                  <PostCard post={post} index={i} />
                </div>
              ))}
            </div>
            <Link
              href="/blog"
              className="mt-8 inline-block font-bold underline decoration-[#25F4EE] decoration-4 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25F4EE]"
            >
              {blog.all}
            </Link>
          </section>

          <section id="sss" tabIndex={-1} className="scroll-mt-8 pb-20 outline-none group-data-[view=faq]/home:pt-16">
            <h2
              className={`${display} ${sticker} mb-8 inline-block rotate-1 bg-[#25F4EE] px-4 py-1 text-4xl shadow-[5px_5px_0_#FFFFFF] md:text-5xl`}
            >
              {faq.title}
            </h2>
            <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,44rem)_1fr]">
            <div className="grid gap-4">
              {faq.items.map(({ q, a }, i) => (
                <details
                  key={q}
                  className={`group border-2 border-[#010101] bg-[#FFFFFF] text-[#010101] shadow-[5px_5px_0_var(--sh)] ${
                    i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"
                  }`}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold focus-visible:outline-4 focus-visible:outline-[#25F4EE]">
                    {q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-[#010101] bg-[#25F4EE] transition-transform group-open:rotate-45 motion-reduce:transition-none">
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-4 text-sm">{a}</p>
                </details>
              ))}
            </div>
            <FaqArt />
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
      </HomeContent>
    </div>
  );
}
