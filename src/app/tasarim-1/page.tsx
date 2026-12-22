import Link from "next/link";
import { anton, spaceMono } from "../fonts";
import { blog, brand, faq, footer, hero } from "@/content/site";

export const metadata = { title: "Tasarım 1 — Fiş" };

const display = "font-[family-name:var(--font-anton)] uppercase";
const mono = "font-[family-name:var(--font-space-mono)]";

export default function FisPage() {
  return (
    <div
      className={`${anton.variable} ${spaceMono.variable} ${mono} min-h-screen bg-[#E4DED0] text-[#1A1A1A]`}
    >
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <span className="text-sm font-bold tracking-[0.2em] uppercase">
          {brand}
        </span>
        <nav className="flex gap-5 text-sm">
          <a className="underline-offset-4 hover:underline" href="#blog">
            Blog
          </a>
          <a className="underline-offset-4 hover:underline" href="#sss">
            Sık sorulanlar
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <section className="grid items-center gap-10 py-10 md:grid-cols-[360px_1fr] md:py-16">
          <div className="mx-auto w-full max-w-[340px] -rotate-1 bg-[#FBF8F1] px-6 pt-6 pb-8 text-sm shadow-[0_2px_0_#cfc8b8] [border-bottom:10px_dotted_#E4DED0]">
            <p className="text-center font-bold tracking-[0.25em]">
              {brand.toUpperCase()}
            </p>
            <p className="mb-4 text-center">— başvuru fişi —</p>
            <div className="border-t border-dashed border-[#1A1A1A] pt-3">
              <Link
                href="#"
                className="flex justify-between py-1 hover:bg-[#1A1A1A] hover:text-[#FBF8F1] focus-visible:bg-[#1A1A1A] focus-visible:text-[#FBF8F1] focus-visible:outline-none"
              >
                <span>1x {hero.brandCta}</span>
                <span>→</span>
              </Link>
              <Link
                href="#"
                className="flex justify-between py-1 hover:bg-[#1A1A1A] hover:text-[#FBF8F1] focus-visible:bg-[#1A1A1A] focus-visible:text-[#FBF8F1] focus-visible:outline-none"
              >
                <span>1x {hero.creatorCta}</span>
                <span>→</span>
              </Link>
            </div>
            <div className="mt-3 flex justify-between border-t border-dashed border-[#1A1A1A] pt-3 font-bold">
              <span>TOPLAM</span>
              <span>0,00</span>
            </div>
            <p className="mt-4 text-center tracking-[0.35em]">|||| || ||| | |||</p>
          </div>

          <div>
            <h1
              className={`${display} text-[clamp(2.6rem,9vw,6rem)] leading-[0.95]`}
            >
              {hero.titleStart}
              <br />
              <span className="mt-2 inline-block -rotate-2 bg-[#E5322D] px-3 py-1 text-[#FBF8F1]">
                {hero.titleEnd}
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base">{hero.text}</p>
          </div>
        </section>

        <section id="blog" className="border-t-2 border-[#1A1A1A] py-12">
          <h2 className={`${display} mb-8 text-4xl md:text-5xl`}>
            {blog.title}
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {blog.posts.map((post, i) => (
              <article
                key={post.title}
                className={`bg-[#FBF8F1] p-5 text-sm [border-bottom:8px_dotted_#E4DED0] ${
                  i === 1 ? "md:rotate-1" : i === 2 ? "md:-rotate-1" : ""
                }`}
              >
                <p className="text-xs tracking-[0.2em] text-[#E5322D] uppercase">
                  {post.tag}
                </p>
                <h3 className="mt-2 text-base font-bold">{post.title}</h3>
                <p className="mt-2">{post.text}</p>
              </article>
            ))}
          </div>
          <a href="#" className="mt-6 inline-block underline underline-offset-4">
            {blog.all}
          </a>
        </section>

        <section id="sss" className="border-t-2 border-[#1A1A1A] py-12">
          <h2 className={`${display} mb-6 text-4xl md:text-5xl`}>
            {faq.title}
          </h2>
          <div className="max-w-3xl divide-y divide-dashed divide-[#1A1A1A] border-y border-dashed border-[#1A1A1A]">
            {faq.items.map((q, i) => (
              <details key={q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5322D]">
                  <span>
                    {String(i + 1).padStart(2, "0")} · {q}
                  </span>
                  <span className="group-open:rotate-45 transition-transform motion-reduce:transition-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm">{faq.placeholder}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 border-t-2 border-[#1A1A1A] px-5 py-6 text-xs">
        <span>{footer.left}</span>
        <span>{footer.right}</span>
      </footer>
    </div>
  );
}
