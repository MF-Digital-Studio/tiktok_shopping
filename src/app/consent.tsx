"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { GA_ID } from "@/lib/analytics";

const KEY = "tsa-consent";
const EVENT = "tsa-consent-change";

type Choice = "granted" | "denied" | null;

function read(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function useChoice(): Choice | "server" {
  return useSyncExternalStore(subscribe, read, () => "server" as const);
}

function clearGaCookies() {
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_") || name === "_gid") {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname}`;
    }
  }
}

function decide(next: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  if (next === "denied") {
    clearGaCookies();
    // Script bu sayfada zaten yüklendiyse (önce kabul edilip sonra geri alındıysa), temiz bir durum için yenile.
    if ("dataLayer" in window) {
      location.reload();
      return;
    }
  }
  window.dispatchEvent(new Event(EVENT));
}

function reset() {
  try {
    localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

const btn =
  "border border-[#FFFFFF]/60 px-3 py-1.5 text-xs font-bold hover:bg-[#FFFFFF] hover:text-[#010101] focus-visible:bg-[#FFFFFF] focus-visible:text-[#010101] focus-visible:outline-none";

export function Consent() {
  const choice = useChoice();
  if (!GA_ID) return null;

  return (
    <>
      {choice === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {choice === null && (
        <div
          role="dialog"
          aria-label="Çerez tercihleri"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl border-2 border-[#25F4EE] bg-[#010101] p-4 text-xs leading-relaxed text-[#FFFFFF]"
        >
          <p>
            Siteyi geliştirmek için Google Analytics çerezleri kullanmak
            istiyoruz. Reddedersen hiçbir analiz çerezi bırakılmaz.{" "}
            <a
              href="/tasarim-5/gizlilik"
              className="underline underline-offset-2"
            >
              Ayrıntılar
            </a>
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" className={btn} onClick={() => decide("denied")}>
              Reddet
            </button>
            <button type="button" className={btn} onClick={() => decide("granted")}>
              Kabul et
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// Alt bilgide: kullanıcı tercihini sonradan değiştirebilsin.
export function CookieSettingsLink() {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      onClick={reset}
      className="underline underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#010101]"
    >
      Çerez tercihleri
    </button>
  );
}
