import Link from "next/link";

// Metin içindeki [etiket](/yol) yazımını site içi bağlantıya çevirir.
export function LinkedText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\(\/[^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    if (!m) return part;
    return (
      <Link
        key={i}
        href={m[2]}
        className="font-bold underline decoration-[#FE2C55] decoration-2 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#25F4EE]"
      >
        {m[1]}
      </Link>
    );
  });
}
