import { anton, spaceMono } from "../fonts";
import { blog, brand, faq, footer, hero } from "@/content/site";
import { ApplyHero } from "./apply-hero";
import { darkDots, display, sticker, stickerHover } from "./ui";

export const metadata = { title: "Tasarım 5 — İki kapı + çıkartma, sert palet" };

const tagColor: Record<string, string> = {
  "Marka rehberi": "bg-[#FF6A13]",
  "Creator rehberi": "bg-[#7B2FF7] !text-[#F3EEE3]",
  "Canlı satış rehberi": "bg-[#C8FF2E]",
};

export default function SertPalet() {
  return (
    <div
      className={`${anton.variable} ${spaceMono.variable} min-h-screen bg-[#0B0B0F] text-[#F3EEE3]`}
    >
      <section className="flex min-h-[100svh] flex-col [--sh:#0B0B0F]">
        <header className="flex items-center justify-between border-b-2 border-[#F3EEE3]/30 bg-[#0B0B0F] px-5 py-3">
          <span
            className={`${display} ${sticker} -rotate-2 bg-[#C8FF2E] px-3 py-1 text-lg shadow-[3px_3px_0_#7B2FF7]`}
          >
            {brand}
          </span>
          <nav className="flex gap-3 text-sm font-medium">
            <a
              href="#blog"
              className="rounded-full border-2 border-[#F3EEE3] px-3 py-1 hover:bg-[#FF6A13] hover:text-[#0B0B0F] focus-visible:bg-[#FF6A13] focus-visible:text-[#0B0B0F] focus-visible:outline-none"
            >
              Blog
            </a>
            <a
              href="#sss"
              className="rounded-full border-2 border-[#F3EEE3] px-3 py-1 hover:bg-[#FF6A13] hover:text-[#0B0B0F] focus-visible:bg-[#FF6A13] focus-visible:text-[#0B0B0F] focus-visible:outline-none"
            >
              Sık sorulanlar
            </a>
          </nav>
        </header>

        <ApplyHero
          titleStart={hero.titleStart}
          titleEnd={hero.titleEnd}
          text={hero.text}
          brandCta={hero.brandCta}
          creatorCta={hero.creatorCta}
        />
      </section>

      <main className={`border-t-2 border-[#F3EEE3]/30 [--sh:#FF6A13] ${darkDots}`}>
        <div className="mx-auto max-w-6xl px-5">
          <section id="blog" className="py-16">
            <h2
              className={`${display} ${sticker} mb-10 inline-block -rotate-1 bg-[#FF6A13] px-4 py-1 text-4xl shadow-[5px_5px_0_#F3EEE3] md:text-5xl`}
            >
              {blog.title}
            </h2>
            <div className="grid gap-7 md:grid-cols-3">
              {blog.posts.map((post, i) => (
                <article
                  key={post.title}
                  className={`${sticker} ${stickerHover} bg-[#F3EEE3] p-5 ${
                    ["-rotate-1", "rotate-1", "-rotate-2"][i]
                  } ${["[--sh:#FF6A13]", "[--sh:#7B2FF7]", "[--sh:#C8FF2E]"][i]}`}
                >
                  <span
                    className={`inline-block rounded-full border-2 border-[#0B0B0F] px-3 py-0.5 text-xs font-bold ${tagColor[post.tag]}`}
                  >
                    {post.tag}
                  </span>
                  <h3 className="mt-3 text-lg leading-snug font-bold">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm">{post.text}</p>
                </article>
              ))}
            </div>
            <a
              href="#"
              className="mt-8 inline-block font-bold underline decoration-[#C8FF2E] decoration-4 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF2E]"
            >
              {blog.all}
            </a>
          </section>

          <section id="sss" className="pb-20">
            <h2
              className={`${display} ${sticker} mb-8 inline-block rotate-1 bg-[#7B2FF7] px-4 py-1 text-4xl !text-[#F3EEE3] shadow-[5px_5px_0_#F3EEE3] md:text-5xl`}
            >
              {faq.title}
            </h2>
            <div className="grid max-w-3xl gap-4">
              {faq.items.map((q, i) => (
                <details
                  key={q}
                  className={`group border-2 border-[#0B0B0F] bg-[#F3EEE3] text-[#0B0B0F] shadow-[5px_5px_0_var(--sh)] ${
                    i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"
                  }`}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold focus-visible:outline-4 focus-visible:outline-[#7B2FF7]">
                    {q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-[#0B0B0F] bg-[#C8FF2E] transition-transform group-open:rotate-45 motion-reduce:transition-none">
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-4 text-sm">{faq.placeholder}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t-2 border-[#0B0B0F] bg-[#FF6A13] text-[#0B0B0F]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-6 text-xs font-bold">
          <span>{footer.left}</span>
          <span>{footer.right}</span>
        </div>
      </footer>
    </div>
  );
}
