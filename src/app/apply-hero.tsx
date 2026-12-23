"use client";

import { useEffect, useRef, useState } from "react";
import type { FormType } from "@/content/forms";
import { En } from "./en";
import { chooseRole, isHomeReload } from "./home-content";
import { NotebookForm } from "./notebook-form";
import { dots, display, sticker } from "./ui";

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
  const lastTrigger = useRef<HTMLElement | null>(null);
  // Form açıkken eklenen geçmiş kaydı: telefonun geri tuşu siteden çıkmak yerine formu kapatır.
  const inHistory = useRef(false);

  useEffect(() => {
    if (!closing) return;
    const id = window.setTimeout(() => {
      setChoice(null);
      setClosing(false);
      // Kapılar `inert` kalktıktan sonra odak geri verilir.
      window.requestAnimationFrame(() => lastTrigger.current?.focus({ preventScroll: true }));
    }, CLOSE_MS);
    return () => window.clearTimeout(id);
  }, [closing]);

  function open(type: FormType, el: HTMLElement | null) {
    lastTrigger.current =
      el ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (!inHistory.current) {
      window.history.pushState(null, "");
      inHistory.current = true;
    }
    setClosing(false);
    setChoice(type);
  }

  function close() {
    // popstate dinleyicisi kapatmayı başlatır.
    if (inHistory.current) window.history.back();
    else setClosing(true);
  }

  useEffect(() => {
    function onPop() {
      if (!inHistory.current) return;
      inHistory.current = false;
      setClosing(true);
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Zaten ana sayfadayken logo bağlantısı bir şey değiştirmez; form açıksa onu kapatır.
  const isOpen = choice !== null;
  useEffect(() => {
    if (!isOpen) return;
    function onClick(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Element) || !e.target.closest("a[href='/']")) return;
      e.preventDefault();
      close();
    }
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [isOpen]);

  // Sayfadaki başka bölümlerden (ör. bilgi bölümü, blog yazısı) form açma isteği.
  useEffect(() => {
    const isType = (v: unknown): v is FormType => v === "brand" || v === "creator";
    function onOpen(e: Event) {
      const type = (e as CustomEvent).detail;
      if (isType(type)) open(type, null);
    }
    // Ana sayfadayken "/#basvuru-…" bağlantıları sayfayı yeniden kurmaz; formu burada açarız.
    function onLink(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a[href^='/#basvuru-']") : null;
      const type = link?.getAttribute("href")?.replace("/#basvuru-", "");
      if (!isType(type)) return;
      e.preventDefault();
      if (window.matchMedia("(min-width: 768px)").matches) window.scrollTo({ top: 0 });
      open(type, link as HTMLElement);
    }
    window.addEventListener("click", onLink, true);
    window.addEventListener("open-application", onOpen);
    const fromHash = window.location.hash.replace("#basvuru-", "");
    if (window.location.hash.startsWith("#basvuru-") && isType(fromHash) && !isHomeReload()) {
      window.setTimeout(() => open(fromHash, null), 0);
    }
    return () => {
      window.removeEventListener("click", onLink, true);
      window.removeEventListener("open-application", onOpen);
    };
  }, []);

  const locked = choice !== null;

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden [--sh:#010101] md:flex-row md:[perspective:1800px]">
      <button
        type="button"
        inert={locked}
        onClick={() => chooseRole("brand")}
        className={`group relative order-1 flex min-w-0 flex-1 shrink-0 flex-col items-start justify-end overflow-hidden bg-[#FE2C55] p-6 text-left text-[#010101] transition-[flex-grow] duration-500 hover:flex-[1.5] focus-visible:flex-[1.5] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#010101] motion-reduce:transition-none md:p-10 ${dots}`}
      >
        <span
          className={`${sticker} absolute top-5 left-5 hidden -rotate-6 rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-bold md:block`}
        >
          satış yapmak istiyorum
        </span>
        <span
          className={`${display} text-[clamp(2.25rem,15vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
        >
          {brandCta}
        </span>
        <span
          className={`${sticker} mt-4 inline-block w-fit -rotate-2 bg-[#FFFFFF] px-3 py-1.5 text-sm font-bold group-hover:rotate-0`}
        >
          Markalar için neler var? ↓
        </span>
      </button>

      <button
        type="button"
        inert={locked}
        onClick={() => chooseRole("creator")}
        className={`group relative order-3 flex min-w-0 flex-1 shrink-0 flex-col items-start justify-end overflow-hidden bg-[#25F4EE] p-6 text-left text-[#010101] transition-[flex-grow] duration-500 hover:flex-[1.5] focus-visible:flex-[1.5] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#25F4EE] motion-reduce:transition-none md:items-end md:p-10 md:text-right ${dots}`}
      >
        <span
          className={`${sticker} absolute top-5 right-5 hidden rotate-6 rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-bold md:block`}
        >
          komisyon kazanmak istiyorum
        </span>
        <span
          className={`${display} text-[clamp(2.25rem,15vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
        >
          {creatorCta}
        </span>
        <span
          className={`${sticker} mt-4 inline-block w-fit rotate-2 bg-[#FFFFFF] px-3 py-1.5 text-sm font-bold group-hover:rotate-0`}
        >
          Creator’lar için neler var? ↓
        </span>
      </button>

      {/* Mobilde iki kapının arasında kendi yerini kaplar (düğmeleri örtmez); masaüstünde ortada durur. */}
      <div
        aria-hidden={locked}
        className="pointer-events-none order-2 shrink-0 bg-[linear-gradient(#FE2C55_50%,#25F4EE_50%)] px-4 py-3 text-center md:absolute md:z-10 md:top-1/2 md:left-1/2 md:w-[min(92vw,44rem)] md:-translate-x-1/2 md:-translate-y-1/2 md:-rotate-2 md:bg-none md:p-0"
      >
        <div className="-rotate-2 md:rotate-0">
        <h1
          className={`${display} ${sticker} bg-[#FFFFFF] px-4 py-4 text-[clamp(1.6rem,4.4vw,3.4rem)] leading-[1.25] md:leading-[1.05] shadow-[7px_7px_0_#010101]`}
        >
          <En>{titleStart}</En>{" "}
          <span className="bg-[#25F4EE] px-2 [box-decoration-break:clone]">
            {titleEnd}
          </span>
        </h1>
        <p
          className={`${sticker} mx-auto mt-4 inline-block max-w-md rotate-1 bg-[#FFFFFF] px-3 py-2 text-sm`}
        >
          {text}
        </p>
        </div>
      </div>

      {choice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={choice === "brand" ? "Marka başvurusu" : "Creator başvurusu"}
          data-closing={closing}
          className="page-sheet fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-[#FFFFFF] md:absolute md:z-20 md:overscroll-auto text-[#010101]"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <div className="relative min-h-full">
            <span aria-hidden="true" className="notebook-rules absolute inset-0" />
            <NotebookForm type={choice} onClose={close} />
          </div>
        </div>
      )}
    </div>
  );
}
