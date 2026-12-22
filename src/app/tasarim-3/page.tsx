import { anton, spaceMono } from "../fonts";
import { blog, brand, faq, footer, hero } from "@/content/site";

export const metadata = { title: "Tasarım 3 — İki kapı" };

const display = "font-[family-name:var(--font-anton)] uppercase";

export default function IkiKapiPage() {
  return (
    <div
      className={`${anton.variable} ${spaceMono.variable} min-h-screen bg-[#F4F1EA] text-[#111]`}
    >
      <section className="flex min-h-[100svh] flex-col">
        <header className="flex items-center justify-between bg-[#111] px-5 py-4 text-[#F4F1EA]">
          <span className="text-sm font-bold tracking-[0.2em] uppercase">
            {brand}
          </span>
          <nav className="flex gap-5 text-sm">
            <a href="#blog" className="hover:underline">
              Blog
            </a>
            <a href="#sss" className="hover:underline">
              Sık sorulanlar
            </a>
          </nav>
        </header>

        <div className="relative flex flex-1 flex-col md:flex-row">
          <a
            href="#"
            className="group flex min-w-0 flex-1 flex-col overflow-hidden justify-end bg-[#D9F24B] p-6 transition-[flex-grow] duration-500 hover:flex-[1.5] focus-visible:flex-[1.5] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#111] motion-reduce:transition-none md:p-10"
          >
            <span className="text-sm">satış yapmak istiyorum</span>
            <span
              className={`${display} text-[clamp(3rem,16vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
            >
              {hero.brandCta}
            </span>
            <span className="mt-2 text-sm font-bold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100">
              Marka başvurusunu aç →
            </span>
          </a>
          <a
            href="#"
            className="group flex min-w-0 flex-1 flex-col overflow-hidden justify-end bg-[#E5322D] p-6 text-[#FBF8F1] transition-[flex-grow] duration-500 hover:flex-[1.5] focus-visible:flex-[1.5] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#FBF8F1] motion-reduce:transition-none md:items-end md:p-10 md:text-right"
          >
            <span className="text-sm">komisyon kazanmak istiyorum</span>
            <span
              className={`${display} text-[clamp(3rem,16vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
            >
              {hero.creatorCta}
            </span>
            <span className="mt-2 text-sm font-bold opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100">
              Creator başvurusunu aç →
            </span>
          </a>

          <div className="pointer-events-none absolute inset-x-0 top-6 px-6 text-center md:top-10">
            <h1
              className={`${display} mx-auto max-w-3xl text-[clamp(1.6rem,4vw,3rem)] leading-tight text-[#111] mix-blend-normal`}
            >
              <span className="bg-[#F4F1EA] px-2 [box-decoration-break:clone]">
                {hero.titleStart} {hero.titleEnd}
              </span>
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm">
              <span className="bg-[#F4F1EA] px-2 [box-decoration-break:clone]">
                {hero.text}
              </span>
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5">
        <section id="blog" className="py-16">
          <h2 className={`${display} mb-8 text-4xl md:text-5xl`}>
            {blog.title}
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {blog.posts.map((post, i) => (
              <article
                key={post.title}
                className={`p-6 ${
                  i === 1 ? "bg-[#E5322D] text-[#FBF8F1]" : i === 2 ? "bg-[#111] text-[#F4F1EA]" : "bg-[#D9F24B]"
                }`}
              >
                <p className="text-xs font-bold tracking-[0.2em] uppercase">
                  {post.tag}
                </p>
                <h3 className="mt-3 text-xl leading-snug font-bold">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm">{post.text}</p>
              </article>
            ))}
          </div>
          <a href="#" className="mt-6 inline-block font-bold underline underline-offset-4">
            {blog.all}
          </a>
        </section>

        <section id="sss" className="border-t-4 border-[#111] py-16">
          <h2 className={`${display} mb-6 text-4xl md:text-5xl`}>
            {faq.title}
          </h2>
          <div className="max-w-3xl divide-y-2 divide-[#111] border-y-2 border-[#111]">
            {faq.items.map((q) => (
              <details key={q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#E5322D]">
                  {q}
                  <span className="text-2xl group-open:rotate-45 transition-transform motion-reduce:transition-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm">{faq.placeholder}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 border-t-4 border-[#111] px-5 py-6 text-xs">
        <span>{footer.left}</span>
        <span>{footer.right}</span>
      </footer>
    </div>
  );
}
