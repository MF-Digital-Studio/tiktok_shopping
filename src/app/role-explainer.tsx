"use client";

import type { RoleContent, RoleKey } from "@/content/site";
import { En } from "./en";
import { chooseRole } from "./home-content";
import { PhoneDemo } from "./phone-demo";
import { VideoEmbed } from "./video-embed";
import { display, sticker } from "./ui";

const accent: Record<RoleKey, string> = {
  brand: "bg-[#FE2C55]",
  creator: "bg-[#25F4EE]",
};

function openApplication(type: RoleKey) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Mobilde form tam ekran açılır; kullanıcı kapatınca kaldığı yerde kalsın.
  if (window.matchMedia("(min-width: 768px)").matches) {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }
  window.dispatchEvent(new CustomEvent("open-application", { detail: type }));
}

// Hangi rolün göründüğünü HomeContent belirler.
const visible: Record<RoleKey, string> = {
  brand: "hidden group-data-[view=brand]/home:block",
  creator: "hidden group-data-[view=creator]/home:block",
};

export function RoleExplainer({ roles }: { roles: RoleContent[] }) {
  return (
    <div className="[--sh:#FFFFFF]">
      {roles.map((r) => (
        <div key={r.key} className={visible[r.key]}>
          <p
            className={`${sticker} mb-4 block w-fit -rotate-2 rounded-full ${accent[r.key]} px-3 py-1 text-xs font-bold tracking-widest uppercase`}
          >
            {r.eyebrow}
          </p>
          <h2 className={`${display} text-[clamp(2.4rem,6vw,4.5rem)] leading-none`}>
            <En>{r.title}</En>
          </h2>
          <p className="mt-5 max-w-2xl text-lg">{r.text}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button
              type="button"
              onClick={() => openApplication(r.key)}
              className={`${sticker} ${display} -rotate-1 ${accent[r.key]} px-5 py-3 text-xl whitespace-nowrap sm:px-6 sm:text-2xl hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]`}
            >
              {r.cta}
            </button>
            <button
              type="button"
              onClick={() => chooseRole(r.key === "brand" ? "creator" : "brand")}
              className="min-h-11 font-bold underline decoration-[#25F4EE] decoration-4 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25F4EE]"
            >
              {r.key === "brand" ? "Creator’ım, bana göre olanı göster" : "Markayım, bana göre olanı göster"}
            </button>
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[17rem_1fr]">
            <PhoneDemo role={r} />

            <div className="grid gap-6">
              <div className="grid gap-6 md:grid-cols-2">
                {r.cards.map((c, i) => (
                  <div
                    key={c.title}
                    className={`${sticker} p-5 ${i ? "rotate-1 bg-[#FE2C55]" : "-rotate-1 bg-[#25F4EE]"}`}
                  >
                    <h3 className={`${display} text-2xl leading-tight`}>{c.title}</h3>
                    <p className="mt-2 text-sm">{c.text}</p>
                  </div>
                ))}
              </div>

              <div className={`${sticker} bg-[#FFFFFF] p-5 shadow-[6px_6px_0_#25F4EE]`}>
                <h3 className="text-lg font-bold">{r.video.heading}</h3>
                <p className="mt-1 text-sm">{r.video.text}</p>
                <VideoEmbed
                  title={r.video.title}
                  channel={r.video.channel}
                  youtubeId={r.video.youtubeId}
                />
                {r.video.youtubeId && (
                  <a
                    href={`https://www.youtube.com/watch?v=${r.video.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm font-bold underline decoration-[#FE2C55] decoration-4 underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FE2C55]"
                  >
                    YouTube’da izle
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => openApplication(r.key)}
                className={`${sticker} ${display} w-fit -rotate-1 ${accent[r.key]} px-5 py-3 text-xl whitespace-nowrap sm:px-6 sm:text-2xl hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]`}
              >
                {r.cta}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
