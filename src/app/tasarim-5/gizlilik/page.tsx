import Link from "next/link";
import { tiktokSans } from "../../fonts";
import { notice } from "@/content/legal";
import { SiteFooter, SiteHeader } from "../chrome";
import { bodyFont, darkDots, display, sticker } from "../ui";

// Yasal sayfa: arama motorlarında öne çıkmasına gerek yok.
export const metadata = {
  title: "Gizlilik ve aydınlatma metni",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <div
      className={`${tiktokSans.variable} ${bodyFont} flex min-h-screen flex-col bg-[#010101] text-[#FFFFFF]`}
    >
      <SiteHeader />
      <main className={`flex-1 overflow-x-clip [--sh:#FE2C55] ${darkDots}`}>
        <article className="mx-auto max-w-3xl px-5 py-14">
          <Link
            href="/tasarim-5"
            className="mb-8 inline-block text-sm font-bold underline decoration-[#25F4EE] decoration-4 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25F4EE]"
          >
            ← Ana sayfa
          </Link>
          <h1
            className={`${display} ${sticker} mb-6 block w-fit -rotate-1 bg-[#25F4EE] px-4 py-2 text-4xl shadow-[6px_6px_0_#FE2C55] md:text-6xl`}
          >
            {notice.title}
          </h1>
          <p className="mb-10 max-w-2xl text-lg">{notice.intro}</p>

          <div
            className={`${sticker} bg-[#FFFFFF] p-6 shadow-[8px_8px_0_#FE2C55] md:p-10`}
          >
            {notice.sections.map((s) => (
              <section key={s.heading} className="mb-8 last:mb-0">
                <h2
                  className={`${display} inline bg-[#25F4EE] px-2 text-2xl leading-[1.5] [box-decoration-break:clone] md:text-3xl`}
                >
                  {s.heading}
                </h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mt-4 leading-relaxed">
                    {p}
                  </p>
                ))}
                {s.items && (
                  <ul className="mt-4 list-disc space-y-1 pl-6 leading-relaxed">
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
