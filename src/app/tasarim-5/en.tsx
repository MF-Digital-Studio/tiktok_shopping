import type { ReactNode } from "react";

// Büyük harfle gösterilen başlıklarda İngilizce kelimeler Türkçe kurala göre
// çevrilince "SHOPPİNG" olur; bunları lang="en" ile işaretleriz.
// Marka adı "TikTok Shop" ise büyük harfe çevrilmez, yazıldığı gibi kalır.
const ENGLISH = /(TikTok Shop(?:’[a-zçğıöşü]+)?|TikTok|Shopping|affiliate)/g;

export function En({ children }: { children: string }) {
  const parts: ReactNode[] = children.split(ENGLISH).map((part, i) =>
    i % 2 ? (
      <span
        key={i}
        lang="en"
        className={part.startsWith("TikTok") ? "normal-case" : undefined}
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
  return <>{parts}</>;
}
