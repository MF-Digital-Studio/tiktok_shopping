import Link from "next/link";
import { tiktokSans } from "../../fonts";
import { notice } from "@/content/legal";
import { bodyFont } from "../ui";

// Yasal sayfa: bilerek sade ve sessiz; arama motorlarında da yer almaz.
export const metadata = {
  title: "Gizlilik ve aydınlatma metni",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <div
      className={`${tiktokSans.variable} ${bodyFont} min-h-screen bg-[#010101] text-[#FFFFFF]/55`}
    >
      <main className="mx-auto max-w-2xl px-5 py-12 text-xs leading-relaxed">
        <Link
          href="/tasarim-5"
          className="mb-8 inline-block underline underline-offset-4 hover:text-[#FFFFFF]/80 focus-visible:text-[#FFFFFF]/80 focus-visible:outline-none"
        >
          ← Ana sayfa
        </Link>
        <h1 className="mb-3 text-sm font-semibold text-[#FFFFFF]/70">
          {notice.title}
        </h1>
        <p className="mb-8">{notice.intro}</p>

        {notice.sections.map((s) => (
          <section key={s.heading} className="mb-6">
            <h2 className="mb-1 font-semibold text-[#FFFFFF]/65">{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="mt-1">
                {p}
              </p>
            ))}
            {s.items && (
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </main>
    </div>
  );
}
