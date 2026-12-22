import Link from "next/link";
import { notFound } from "next/navigation";
import { anton, spaceMono } from "../../../fonts";
import { blog } from "@/content/site";
import { En } from "../../en";
import { SiteFooter, SiteHeader } from "../../chrome";
import { darkDots, display, sticker } from "../../ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blog.posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blog.posts.find((p) => p.slug === slug);
  return { title: post ? `${post.title} — TikTok Shop Ajans` : "Yazı bulunamadı" };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = blog.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const accent = post.cta.type === "brand" ? "bg-[#FE2C55]" : "bg-[#25F4EE]";

  return (
    <div
      className={`${anton.variable} ${spaceMono.variable} flex min-h-screen flex-col bg-[#010101] text-[#FFFFFF]`}
    >
      <SiteHeader />
      <main className={`flex-1 overflow-x-clip [--sh:#FE2C55] ${darkDots}`}>
        <article className="mx-auto max-w-3xl px-5 py-14">
          <Link
            href="/tasarim-5/blog"
            className="mb-8 inline-block text-sm font-bold underline decoration-[#25F4EE] decoration-4 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25F4EE]"
          >
            ← Tüm rehberler
          </Link>

          <p
            className={`${sticker} mb-5 block w-fit -rotate-2 rounded-full ${accent} px-3 py-1 text-xs font-bold tracking-widest uppercase [--sh:#FFFFFF]`}
          >
            {post.tag}
          </p>
          <h1
            className={`${display} text-[clamp(2.4rem,7vw,4.5rem)] leading-[1.02]`}
          >
            <En>{post.title}</En>
          </h1>
          <p className="mt-6 max-w-xl text-lg">{post.text}</p>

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
                <p className="mt-4 leading-relaxed">{s.text}</p>
              </section>
            ))}
            {post.source && (
              <p className="mt-8 border-t-2 border-dashed border-[#010101]/40 pt-4 text-sm">
                <span className="font-bold">Kaynak · </span>
                {post.source}
              </p>
            )}
          </div>

          <Link
            href={`/tasarim-5#basvuru-${post.cta.type}`}
            className={`${sticker} ${display} mt-10 inline-block -rotate-1 ${accent} px-6 py-3 text-2xl shadow-[5px_5px_0_#FFFFFF] hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]`}
          >
            {post.cta.label}
          </Link>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
