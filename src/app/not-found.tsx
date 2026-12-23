import type { Metadata } from "next";
import Link from "next/link";
import { MessageScreen, messageCta } from "./message-screen";

export const metadata: Metadata = { title: "Sayfa bulunamadı — TikTok Shop Ajans" };

export default function NotFound() {
  return (
    <MessageScreen
      badge="404"
      title="Bu sayfa rafta yok"
      text="Aradığın sayfa taşınmış ya da adres yanlış yazılmış olabilir."
    >
      <Link href="/" className={`${messageCta} -rotate-1 bg-[#FE2C55]`}>
        Ana sayfaya dön
      </Link>
      <Link href="/blog" className={`${messageCta} rotate-1 bg-[#FFFFFF]`}>
        Rehberleri gör
      </Link>
    </MessageScreen>
  );
}
