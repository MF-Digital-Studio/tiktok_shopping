import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "./chrome";
import { tiktokSans } from "./fonts";
import { bodyFont, darkDots, display, sticker } from "./ui";

export const messageCta = `${sticker} ${display} inline-block px-5 py-3 text-xl hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]`;

// 404 ve beklenmeyen hata sayfalarının ortak görünümü.
export function MessageScreen({
  badge,
  title,
  text,
  children,
}: {
  badge: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`${tiktokSans.variable} ${bodyFont} flex min-h-screen flex-col bg-[#010101] text-[#FFFFFF]`}
    >
      <SiteHeader />
      <main className={`flex flex-1 items-center overflow-x-clip ${darkDots}`}>
        <div className="mx-auto w-full max-w-6xl px-5 py-16">
          <p
            aria-hidden="true"
            className={`${display} ${sticker} inline-block -rotate-3 bg-[#25F4EE] px-6 text-[clamp(5rem,24vw,12rem)] leading-[1.05] [--sh:#FE2C55]`}
          >
            {badge}
          </p>
          <h1 className={`${display} mt-10 text-[clamp(2rem,7vw,4rem)] leading-[1.02]`}>{title}</h1>
          <p className="mt-4 max-w-lg text-lg">{text}</p>
          <div className="mt-8 flex flex-wrap gap-4 [--sh:#FFFFFF]">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
