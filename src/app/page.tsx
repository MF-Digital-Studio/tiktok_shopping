import Link from "next/link";

const options = [
  { href: "/tasarim-1", title: "1 — Fiş", text: "Kâğıt dokusu, mono yazı, tek kırmızı vurgu." },
  { href: "/tasarim-2", title: "2 — Çıkartma albümü", text: "Eğik çıkartmalar, kalın çerçeve, canlı renkler." },
  { href: "/tasarim-3", title: "3 — İki kapı", text: "Sayfa Marka ve Creator diye ikiye bölünür." },
  { href: "/tasarim-4", title: "4 — İki kapı + çıkartma", text: "2 ve 3'ün karışımı: bölünmüş açılış, çıkartma dili." },
  { href: "/tasarim-5", title: "5 — Aynısı, sert palet", text: "Siyah, mor, turuncu, krem ve asit yeşil." },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-16">
      <p className="text-sm text-neutral-500">Geçici seçim ekranı</p>
      <h1 className="text-3xl font-semibold">tiktok_shopping tasarım önizlemeleri</h1>
      <ul className="grid gap-3">
        {options.map((o) => (
          <li key={o.href}>
            <Link
              href={o.href}
              className="block rounded-lg border border-neutral-300 p-4 hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
            >
              <span className="font-medium">{o.title}</span>
              <span className="block text-sm text-neutral-600">{o.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
