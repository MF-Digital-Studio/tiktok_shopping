import { anton, spaceMono } from "../fonts";
import { blog, brand, faq, footer, hero } from "@/content/site";

export const metadata = { title: "Tasarım 4 — İki kapı + çıkartma" };

const display = "font-[family-name:var(--font-anton)] uppercase";
const sticker =
  "border-2 border-[#111] shadow-[5px_5px_0_#111] transition-transform motion-reduce:transition-none";
const stickerHover =
  "hover:-translate-y-1 hover:rotate-0 focus-visible:-translate-y-1 focus-visible:rotate-0 focus-visible:outline-none";
const dots =
  "[background-image:radial-gradient(rgba(17,17,17,0.14)_1.4px,transparent_1.4px)] [background-size:20px_20px]";

const tagColor: Record<string, string> = {
  "Marka rehberi": "bg-[#FFD84D]",
  "Creator rehberi": "bg-[#FF5C7A]",
  "Canlı satış rehberi": "bg-[#6EE7D8]",
};

export default function MixPage() {
  return (
    <div
      className={`${anton.variable} ${spaceMono.variable} min-h-screen bg-[#F4EEDF] text-[#111]`}
    >
      <section className="flex min-h-[100svh] flex-col">
        <header className="flex items-center justify-between border-b-2 border-[#111] bg-[#F4EEDF] px-5 py-3">
          <span
            className={`${display} ${sticker} -rotate-2 bg-[#6EE7D8] px-3 py-1 text-lg shadow-[3px_3px_0_#111]`}
          >
            {brand}
          </span>
          <nav className="flex gap-3 text-sm font-medium">
            <a
              href="#blog"
              className="rounded-full border-2 border-[#111] bg-[#FBF8F1] px-3 py-1 hover:bg-[#FFD84D] focus-visible:bg-[#FFD84D] focus-visible:outline-none"
            >
              Blog
            </a>
            <a
              href="#sss"
              className="rounded-full border-2 border-[#111] bg-[#FBF8F1] px-3 py-1 hover:bg-[#FFD84D] focus-visible:bg-[#FFD84D] focus-visible:outline-none"
            >
              Sık sorulanlar
            </a>
          </nav>
        </header>

        <div className="relative flex flex-1 flex-col md:flex-row">
          <a
            href="#"
            className={`group relative flex min-w-0 flex-1 flex-col justify-end overflow-hidden bg-[#FFD84D] p-6 transition-[flex-grow] duration-500 hover:flex-[1.5] focus-visible:flex-[1.5] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#111] motion-reduce:transition-none md:p-10 ${dots}`}
          >
            <span
              className={`${sticker} absolute top-5 left-5 hidden -rotate-6 rounded-full bg-[#FBF8F1] px-3 py-1 text-xs font-bold md:block`}
            >
              satış yapmak istiyorum
            </span>
            <span
              className={`${display} text-[clamp(3rem,16vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
            >
              {hero.brandCta}
            </span>
            <span
              className={`${sticker} mt-4 inline-block w-fit -rotate-2 bg-[#FBF8F1] px-3 py-1.5 text-sm font-bold group-hover:rotate-0`}
            >
              Marka başvurusunu aç →
            </span>
          </a>

          <a
            href="#"
            className={`group relative flex min-w-0 flex-1 flex-col justify-end overflow-hidden bg-[#FF5C7A] p-6 transition-[flex-grow] duration-500 hover:flex-[1.5] focus-visible:flex-[1.5] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#111] motion-reduce:transition-none md:items-end md:p-10 md:text-right ${dots}`}
          >
            <span
              className={`${sticker} absolute top-5 right-5 hidden rotate-6 rounded-full bg-[#FBF8F1] px-3 py-1 text-xs font-bold md:block`}
            >
              komisyon kazanmak istiyorum
            </span>
            <span
              className={`${display} text-[clamp(3rem,16vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
            >
              {hero.creatorCta}
            </span>
            <span
              className={`${sticker} mt-4 inline-block w-fit rotate-2 bg-[#FBF8F1] px-3 py-1.5 text-sm font-bold group-hover:rotate-0`}
            >
              Creator başvurusunu aç →
            </span>
          </a>

          <div className="pointer-events-none absolute top-1/2 left-1/2 w-[min(92vw,44rem)] -translate-x-1/2 -translate-y-1/2 -rotate-2 text-center">
            <h1
              className={`${display} ${sticker} bg-[#FBF8F1] px-4 py-4 text-[clamp(1.6rem,4.4vw,3.4rem)] leading-[1.05] shadow-[7px_7px_0_#111]`}
            >
              {hero.titleStart}{" "}
              <span className="bg-[#6EE7D8] px-2 [box-decoration-break:clone]">
                {hero.titleEnd}
              </span>
            </h1>
            <p
              className={`${sticker} mx-auto mt-4 inline-block max-w-md rotate-1 bg-[#FBF8F1] px-3 py-2 text-sm`}
            >
              {hero.text}
            </p>
          </div>
        </div>
      </section>

      <main className={`border-t-2 border-[#111] ${dots}`}>
        <div className="mx-auto max-w-6xl px-5">
          <section id="blog" className="py-16">
            <h2
              className={`${display} ${sticker} mb-10 inline-block -rotate-1 bg-[#FFD84D] px-4 py-1 text-4xl md:text-5xl`}
            >
              {blog.title}
            </h2>
            <div className="grid gap-7 md:grid-cols-3">
              {blog.posts.map((post, i) => (
                <article
                  key={post.title}
                  className={`${sticker} ${stickerHover} bg-[#FBF8F1] p-5 ${
                    ["-rotate-1", "rotate-1", "-rotate-2"][i]
                  }`}
                >
                  <span
                    className={`inline-block rounded-full border-2 border-[#111] px-3 py-0.5 text-xs font-bold ${tagColor[post.tag]}`}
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
              className="mt-8 inline-block font-bold underline decoration-[#FF5C7A] decoration-4 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#111]"
            >
              {blog.all}
            </a>
          </section>

          <section id="sss" className="pb-20">
            <h2
              className={`${display} ${sticker} mb-8 inline-block rotate-1 bg-[#FF5C7A] px-4 py-1 text-4xl md:text-5xl`}
            >
              {faq.title}
            </h2>
            <div className="grid max-w-3xl gap-4">
              {faq.items.map((q, i) => (
                <details
                  key={q}
                  className={`group border-2 border-[#111] bg-[#FBF8F1] shadow-[5px_5px_0_#111] ${
                    i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"
                  }`}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold focus-visible:outline-4 focus-visible:outline-[#FF5C7A]">
                    {q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-[#111] bg-[#FFD84D] transition-transform group-open:rotate-45 motion-reduce:transition-none">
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

      <footer className="border-t-2 border-[#111] bg-[#111] text-[#F4EEDF]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-6 text-xs">
          <span>{footer.left}</span>
          <span>{footer.right}</span>
        </div>
      </footer>
    </div>
  );
}
