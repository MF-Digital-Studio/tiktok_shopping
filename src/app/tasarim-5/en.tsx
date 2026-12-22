import type { ReactNode } from "react";

// Büyük harfle gösterilen başlıklarda İngilizce kelimeler Türkçe kurala göre
// çevrilince "TİKTOK" / "SHOPPİNG" olur. Bu kelimeleri lang="en" ile işaretleriz.
const ENGLISH = /(TikTok|Shopping|affiliate)/g;

export function En({ children }: { children: string }) {
  const parts: ReactNode[] = children.split(ENGLISH).map((part, i) =>
    i % 2 ? (
      <span key={i} lang="en">
        {part}
      </span>
    ) : (
      part
    ),
  );
  return <>{parts}</>;
}
