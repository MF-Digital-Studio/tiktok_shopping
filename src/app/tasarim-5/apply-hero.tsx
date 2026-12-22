"use client";

import { useEffect, useRef, useState } from "react";
import type { FormType } from "@/content/forms";
import { NotebookForm } from "./notebook-form";
import { dots, darkDots, display, sticker } from "./ui";

type Props = {
  titleStart: string;
  titleEnd: string;
  text: string;
  brandCta: string;
  creatorCta: string;
};

// Kapatma animasyonunun süresiyle (globals.css, .page-sheet) uyumlu olmalı.
const CLOSE_MS = 450;

export function ApplyHero({
  titleStart,
  titleEnd,
  text,
  brandCta,
  creatorCta,
}: Props) {
  const [choice, setChoice] = useState<FormType | null>(null);
  const [closing, setClosing] = useState(false);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!closing) return;
    const id = window.setTimeout(() => {
      setChoice(null);
      setClosing(false);
      // Kapılar `inert` kalktıktan sonra odak geri verilir.
      window.requestAnimationFrame(() => lastTrigger.current?.focus());
    }, CLOSE_MS);
    return () => window.clearTimeout(id);
  }, [closing]);

  function open(type: FormType, el: HTMLButtonElement) {
    lastTrigger.current = el;
    setClosing(false);
    setChoice(type);
  }

  const locked = choice !== null;

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden [--sh:#0B0B0F] [perspective:1800px] md:flex-row">
      <button
        type="button"
        inert={locked}
        onClick={(e) => open("brand", e.currentTarget)}
        className={`group relative flex min-w-0 flex-1 flex-col items-start justify-end overflow-hidden bg-[#FF6A13] p-6 text-left text-[#0B0B0F] transition-[flex-grow] duration-500 hover:flex-[1.5] focus-visible:flex-[1.5] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#0B0B0F] motion-reduce:transition-none md:p-10 ${dots}`}
      >
        <span
          className={`${sticker} absolute top-5 left-5 hidden -rotate-6 rounded-full bg-[#F3EEE3] px-3 py-1 text-xs font-bold md:block`}
        >
          satış yapmak istiyorum
        </span>
        <span
          className={`${display} text-[clamp(3rem,16vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
        >
          {brandCta}
        </span>
        <span
          className={`${sticker} mt-4 inline-block w-fit -rotate-2 bg-[#F3EEE3] px-3 py-1.5 text-sm font-bold group-hover:rotate-0`}
        >
          Marka başvurusunu aç →
        </span>
      </button>

      <button
        type="button"
        inert={locked}
        onClick={(e) => open("creator", e.currentTarget)}
        className={`group relative flex min-w-0 flex-1 flex-col items-start justify-end overflow-hidden bg-[#7B2FF7] p-6 text-left text-[#F3EEE3] transition-[flex-grow] duration-500 hover:flex-[1.5] focus-visible:flex-[1.5] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#C8FF2E] motion-reduce:transition-none md:items-end md:p-10 md:text-right ${darkDots}`}
      >
        <span
          className={`${sticker} absolute top-5 right-5 hidden rotate-6 rounded-full bg-[#C8FF2E] px-3 py-1 text-xs font-bold md:block`}
        >
          komisyon kazanmak istiyorum
        </span>
        <span
          className={`${display} text-[clamp(3rem,16vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
        >
          {creatorCta}
        </span>
        <span
          className={`${sticker} mt-4 inline-block w-fit rotate-2 bg-[#F3EEE3] px-3 py-1.5 text-sm font-bold group-hover:rotate-0`}
        >
          Creator başvurusunu aç →
        </span>
      </button>

      <div
        aria-hidden={locked}
        className="pointer-events-none absolute top-1/2 left-1/2 w-[min(92vw,44rem)] -translate-x-1/2 -translate-y-1/2 -rotate-2 text-center"
      >
        <h1
          className={`${display} ${sticker} bg-[#F3EEE3] px-4 py-4 text-[clamp(1.6rem,4.4vw,3.4rem)] leading-[1.05] shadow-[7px_7px_0_#0B0B0F]`}
        >
          {titleStart}{" "}
          <span className="bg-[#C8FF2E] px-2 [box-decoration-break:clone]">
            {titleEnd}
          </span>
        </h1>
        <p
          className={`${sticker} mx-auto mt-4 inline-block max-w-md rotate-1 bg-[#F3EEE3] px-3 py-2 text-sm`}
        >
          {text}
        </p>
      </div>

      {choice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={choice === "brand" ? "Marka başvurusu" : "Creator başvurusu"}
          data-closing={closing}
          className="page-sheet absolute inset-0 z-20 overflow-y-auto bg-[#F3EEE3] text-[#0B0B0F]"
          onKeyDown={(e) => {
            if (e.key === "Escape") setClosing(true);
          }}
        >
          <div className="relative min-h-full">
            <span aria-hidden="true" className="notebook-rules absolute inset-0" />
            <NotebookForm type={choice} onClose={() => setClosing(true)} />
          </div>
        </div>
      )}
    </div>
  );
}
