"use client";

import { useEffect } from "react";
import { MessageScreen, messageCta } from "./message-screen";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <MessageScreen
      badge="Tüh!"
      title="Bir şeyler ters gitti"
      text="Sayfa yüklenirken bir sorun çıktı. Yeniden denemek çoğu zaman yeter."
    >
      <button type="button" onClick={() => retry()} className={`${messageCta} -rotate-1 bg-[#FE2C55]`}>
        Yeniden dene
      </button>
      {/* Bozuk durumu temizlemek için tam sayfa yüklemesi. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className={`${messageCta} rotate-1 bg-[#FFFFFF]`}>
        Ana sayfaya dön
      </a>
    </MessageScreen>
  );
}
