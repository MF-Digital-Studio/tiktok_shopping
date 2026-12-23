import Link from "next/link";
import { notFound } from "next/navigation";
import { tiktokSans } from "../../fonts";
import { blog, brand } from "@/content/site";
import { En } from "../../en";
import { SiteFooter, SiteHeader } from "../../chrome";
import { LinkedText } from "../../linked-text";
import { PostArt } from "../../post-art";
import { PostCard } from "../../post-card";
import { openGraph } from "@/lib/seo";
import { JsonLd } from "@/lib/json-ld";
import { SITE_URL } from "@/lib/analytics";
import { bodyFont, darkDots, display, sticker } from "../../ui";

const dateFormat = new Intl.DateTimeFormat("tr", { dateStyle: "long", timeZone: "UTC" });

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blog.posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blog.posts.find((p) => p.slug === slug);
  if (!post) return { title: "Yazı bulunamadı" };
  const title = `${post.title} — TikTok Shop Ajans`;
  return {
    title,
    description: post.text,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: openGraph({
      type: "article",
      url: `/blog/${post.slug}`,
      title,
      description: post.text,
    }),
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = blog.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const accent = post.cta.type === "brand" ? "bg-[#FE2C55]" : "bg-[#25F4EE]";

  return (
    <div
      className={`${tiktokSans.variable} ${bodyFont} flex min-h-screen flex-col bg-[#010101] text-[#FFFFFF]`}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: post.text,
              inLanguage: "tr",
              datePublished: post.published,
              dateModified: post.updated,
              author: { "@type": "Organization", name: brand, url: `${SITE_URL}/` },
              mainEntityOfPage: url,
              url,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Ana sayfa", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
              ],
            },
          ],
        }}
      />
      <SiteHeader />
      <main className={`flex-1 overflow-x-clip [--sh:#FE2C55] ${darkDots}`}>
        <article className="mx-auto max-w-3xl px-5 py-14">
          <Link
            href="/blog"
            className="mb-8 inline-block text-sm font-bold underline decoration-[#25F4EE] decoration-4 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25F4EE]"
          >
            ← Tüm rehberler
          </Link>

          <div className="grid items-center gap-8 md:grid-cols-[1fr_17rem]">
            <div>
              <p
                className={`${sticker} mb-5 block w-fit -rotate-2 rounded-full ${accent} px-3 py-1 text-xs font-bold tracking-widest uppercase [--sh:#FFFFFF]`}
              >
                {post.tag}
              </p>
              <h1
                className={`${display} text-[clamp(2.4rem,6vw,3.5rem)] leading-[1.02]`}
              >
                <En>{post.title}</En>
              </h1>
              <p className="mt-6 max-w-xl text-lg">{post.text}</p>
            </div>
            <PostArt
              slug={post.slug}
              className={`${sticker} mr-2 rotate-2 border-[#FFFFFF] [--sh:#FFFFFF]`}
            />
          </div>

          <div
            className={`${sticker} mt-10 bg-[#FFFFFF] p-6 shadow-[8px_8px_0_#FE2C55] md:p-10`}
          >
            {post.sections.map((s) => (
              <section key={s.heading} className="mb-8 last:mb-0">
                <h2
                  className={`${display} inline bg-[#25F4EE] px-2 text-2xl leading-[1.5] [box-decoration-break:clone] md:text-3xl`}
                >
                  {s.heading}
                </h2>
                <p className="mt-4 leading-relaxed">
                  <LinkedText text={s.text} />
                </p>
              </section>
            ))}
            <div className="mt-8 border-t-2 border-dashed border-[#010101]/40 pt-4 text-sm">
              <p>
                <span className="font-bold">Kaynak · </span>
                <a
                  href={post.source.url}
                  target="_blank"
                  rel="noopener"
                  className="underline underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#25F4EE]"
                >
                  {post.source.label}
                </a>{" "}
                (İngilizce)
              </p>
              <p className="mt-1">
                <span className="font-bold">Güncellendi · </span>
                <time dateTime={post.updated}>{dateFormat.format(new Date(post.updated))}</time>
              </p>
            </div>
          </div>

          <Link
            href={`/#basvuru-${post.cta.type}`}
            className={`${sticker} ${display} mt-10 inline-block -rotate-1 ${accent} px-6 py-3 text-2xl shadow-[5px_5px_0_#FFFFFF] hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]`}
          >
            {post.cta.label}
          </Link>
        </article>

        <aside className="mx-auto max-w-6xl px-5 pb-16">
          <h2 className={`${display} mb-6 text-3xl`}>Diğer rehberler</h2>
          <div className="grid gap-7 md:grid-cols-2">
            {blog.posts
              .filter((p) => p.slug !== post.slug)
              .map((p, i) => (
                <PostCard key={p.slug} post={p} index={i} />
              ))}
          </div>
        </aside>
      </main>
      <SiteFooter />
    </div>
  );
}
