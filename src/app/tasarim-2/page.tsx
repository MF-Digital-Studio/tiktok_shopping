import { anton, spaceMono } from "../fonts";
import { blog, brand, faq, footer, hero } from "@/content/site";

export const metadata = { title: "Tasarım 2 — Çıkartma albümü" };

const display = "font-[family-name:var(--font-anton)] uppercase";
const sticker =
  "border-2 border-[#111] shadow-[5px_5px_0_#111] transition-transform motion-reduce:transition-none hover:-translate-y-1 hover:rotate-0 focus-visible:-translate-y-1 focus-visible:rotate-0 focus-visible:outline-none";

export default function CikartmaPage() {
  return (
    <div
      className={`${anton.variable} ${spaceMono.variable} min-h-screen bg-[#F4EEDF] text-[#111] [background-image:radial-gradient(#d9d0bb_1.2px,transparent_1.2px)] [background-size:22px_22px]`}
    >
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <span
          className={`${display} -rotate-2 border-2 border-[#111] bg-[#6EE7D8] px-3 py-1 text-lg shadow-[3px_3px_0_#111]`}
        >
          {brand}
        </span>
        <nav className="flex gap-3 text-sm font-medium">
          <a
            href="#blog"
            className="rounded-full border-2 border-[#111] bg-[#FBF8F1] px-3 py-1 hover:bg-[#FFD84D]"
          >
            Blog
          </a>
          <a
            href="#sss"
            className="rounded-full border-2 border-[#111] bg-[#FBF8F1] px-3 py-1 hover:bg-[#FFD84D]"
          >
            Sık sorulanlar
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <section className="py-10 md:py-16">
          <h1
            className={`${display} max-w-4xl text-[clamp(2.6rem,9vw,6.5rem)] leading-[0.95]`}
          >
            {hero.titleStart}{" "}
            <span className="inline-block -rotate-2 bg-[#FFD84D] px-3 [box-decoration-break:clone]">
              {hero.titleEnd}
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg">{hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-5">
            <a
              href="#"
              className={`${sticker} ${display} -rotate-3 bg-[#FFD84D] px-6 py-3 text-3xl`}
            >
              {hero.brandCta}
            </a>
            <a
              href="#"
              className={`${sticker} ${display} rotate-2 bg-[#FF5C7A] px-6 py-3 text-3xl`}
            >
              {hero.creatorCta}
            </a>
          </div>
        </section>

        <section id="blog" className="py-12">
          <h2 className={`${display} mb-8 text-4xl md:text-5xl`}>
            {blog.title}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {blog.posts.map((post, i) => (
              <article
                key={post.title}
                className={`${sticker} bg-[#FBF8F1] p-5 ${
                  ["-rotate-1", "rotate-1", "-rotate-2"][i]
                }`}
              >
                <span className="inline-block rounded-full border-2 border-[#111] bg-[#6EE7D8] px-3 py-0.5 text-xs font-bold">
                  {post.tag}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-snug">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm">{post.text}</p>
              </article>
            ))}
          </div>
          <a
            href="#"
            className="mt-8 inline-block font-bold underline decoration-[#FF5C7A] decoration-4 underline-offset-4"
          >
            {blog.all}
          </a>
        </section>

        <section id="sss" className="py-12">
          <h2 className={`${display} mb-6 text-4xl md:text-5xl`}>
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
                  <span className="grid size-7 place-items-center rounded-full border-2 border-[#111] bg-[#FFD84D] group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-4 text-sm">{faq.placeholder}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 border-t-2 border-[#111] px-5 py-6 text-xs">
        <span>{footer.left}</span>
        <span>{footer.right}</span>
      </footer>
    </div>
  );
}
