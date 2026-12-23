"use client";

import { useEffect, useRef, useState, type MouseEventHandler } from "react";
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

// Defter sayfası ve kalem: açılacak başvuru formunun küçük hâli.
function ApplyButton({
  label,
  tint,
  onClick,
}: {
  label: string;
  tint: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="group/apply relative z-[1] mb-2 flex cursor-pointer items-center outline-none md:mb-5"
    >
      <span
        className={`${sticker} grid size-12 -rotate-6 place-items-center rounded-2xl bg-[#FFFFFF] transition-transform group-hover/apply:rotate-0 group-hover/apply:scale-110 group-focus-visible/apply:outline-4 group-focus-visible/apply:outline-offset-4 group-focus-visible/apply:outline-[#010101] motion-reduce:transition-none md:size-20`}
      >
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="size-8 overflow-visible md:size-14"
          fill="none"
          stroke="#010101"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 5h20l8 8v30H9z" fill="#FFFFFF" />
          <path d="M29 5v8h8z" fill={tint} />
          <path d="M15 19h15M15 26h11M15 33h7" />
          <g className="transition-transform duration-300 group-hover/apply:-translate-x-1 group-hover/apply:translate-y-1 motion-reduce:transition-none">
            <path d="M25 40l2-7 13-13 5 5-13 13z" fill={tint} />
            <path d="M36.5 23.5l5 5" />
          </g>
        </svg>
      </span>
      <span
        className={`${sticker} -ml-2 rotate-2 rounded-full bg-[#010101] py-1.5 pr-4 pl-5 text-sm font-bold text-[#FFFFFF] md:text-base`}
      >
        Başvur
      </span>
    </button>
  );
}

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

  function openFromDoor(type: FormType, el: HTMLElement) {
    // Masaüstünde form banner'ın içinde açılır; banner'ın tamamı görünsün.
    if (window.matchMedia("(min-width: 768px)").matches) window.scrollTo({ top: 0 });
    open(type, el);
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
      <div
        inert={locked}
        className={`group relative order-1 flex min-w-0 flex-1 shrink-0 flex-col items-start justify-end overflow-hidden bg-[#FE2C55] px-6 py-4 text-[#010101] transition-[flex-grow] duration-500 hover:flex-[1.5] has-[:focus-visible]:flex-[1.5] motion-reduce:transition-none md:p-10 ${dots}`}
      >
        <span
          className={`${sticker} absolute top-5 left-5 hidden -rotate-6 rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-bold md:block`}
        >
          satış yapmak istiyorum
        </span>
        <ApplyButton
          label="Marka başvuru formunu aç"
          tint="#25F4EE"
          onClick={(e) => openFromDoor("brand", e.currentTarget)}
        />
        {/* Kapının geri kalanı (after katmanı) o tarafın içeriğini açar. */}
        <button
          type="button"
          onClick={() => chooseRole("brand")}
          className="flex cursor-pointer flex-col items-start text-left outline-none after:absolute after:inset-0 focus-visible:after:outline-4 focus-visible:after:-outline-offset-8 focus-visible:after:outline-[#010101]"
        >
          <span
            className={`${display} text-[clamp(2.25rem,15vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
          >
            {brandCta}
          </span>
          <span
            className={`${sticker} mt-3 inline-block w-fit md:mt-4 -rotate-2 bg-[#FFFFFF] px-3 py-1.5 text-sm font-bold group-hover:rotate-0`}
          >
            Markalar için neler var? ↓
          </span>
        </button>
      </div>

      <div
        inert={locked}
        className={`group relative order-3 flex min-w-0 flex-1 shrink-0 flex-col items-start justify-end overflow-hidden bg-[#25F4EE] px-6 py-4 text-[#010101] transition-[flex-grow] duration-500 hover:flex-[1.5] has-[:focus-visible]:flex-[1.5] motion-reduce:transition-none md:items-end md:p-10 ${dots}`}
      >
        <span
          className={`${sticker} absolute top-5 right-5 hidden rotate-6 rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-bold md:block`}
        >
          komisyon kazanmak istiyorum
        </span>
        <ApplyButton
          label="Creator başvuru formunu aç"
          tint="#FE2C55"
          onClick={(e) => openFromDoor("creator", e.currentTarget)}
        />
        {/* Kapının geri kalanı (after katmanı) o tarafın içeriğini açar. */}
        <button
          type="button"
          onClick={() => chooseRole("creator")}
          className="flex cursor-pointer flex-col items-start text-left outline-none after:absolute after:inset-0 focus-visible:after:outline-4 focus-visible:after:-outline-offset-8 focus-visible:after:outline-[#010101] md:items-end md:text-right"
        >
          <span
            className={`${display} text-[clamp(2.25rem,15vw,5rem)] leading-[0.9] md:text-[clamp(3rem,7.5vw,8rem)]`}
          >
            {creatorCta}
          </span>
          <span
            className={`${sticker} mt-3 inline-block w-fit md:mt-4 rotate-2 bg-[#FFFFFF] px-3 py-1.5 text-sm font-bold group-hover:rotate-0`}
          >
            Creator’lar için neler var? ↓
          </span>
        </button>
      </div>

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
