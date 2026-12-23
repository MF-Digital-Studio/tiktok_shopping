"use client";

import { useState } from "react";
import type { RoleContent, RoleKey } from "@/content/site";
import { En } from "./en";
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

export function RoleExplainer({ roles }: { roles: RoleContent[] }) {
  const [active, setActive] = useState<RoleKey>(roles[0].key);

  return (
    <div className="[--sh:#FFFFFF]">
      <div role="tablist" aria-label="Kimin için?" className="mb-10 flex flex-wrap gap-4">
        {roles.map((r, i) => {
          const on = r.key === active;
          return (
            <button
              key={r.key}
              type="button"
              role="tab"
              id={`tab-${r.key}`}
              aria-selected={on}
              aria-controls={`panel-${r.key}`}
              onClick={() => setActive(r.key)}
              className={`${sticker} ${display} px-5 py-2 text-xl ${i ? "rotate-1" : "-rotate-1"} ${
                on
                  ? `${accent[r.key]} shadow-[5px_5px_0_#FFFFFF]`
                  : "bg-[#010101] !text-[#FFFFFF] !border-[#FFFFFF] shadow-none"
              } focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]`}
            >
              {r.tab}
            </button>
          );
        })}
      </div>

      {roles.map((r) => (
        <div
          key={r.key}
          role="tabpanel"
          id={`panel-${r.key}`}
          aria-labelledby={`tab-${r.key}`}
          hidden={r.key !== active}
        >
          <p
            className={`${sticker} mb-4 block w-fit -rotate-2 rounded-full ${accent[r.key]} px-3 py-1 text-xs font-bold tracking-widest uppercase`}
          >
            {r.eyebrow}
          </p>
          <h2 className={`${display} text-[clamp(2.4rem,6vw,4.5rem)] leading-none`}>
            <En>{r.title}</En>
          </h2>
          <p className="mt-5 max-w-2xl text-lg">{r.text}</p>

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
                className={`${sticker} ${display} w-fit -rotate-1 ${accent[r.key]} px-6 py-3 text-2xl hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]`}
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
