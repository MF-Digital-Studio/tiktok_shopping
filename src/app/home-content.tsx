"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { RoleKey } from "@/content/site";

type View = RoleKey | "faq";

const hashOf: Record<RoleKey, string> = { brand: "#marka", creator: "#creator" };

export function chooseRole(role: RoleKey) {
  window.dispatchEvent(new CustomEvent("choose-role", { detail: role }));
}

let reloadHandled = false;

// Ana sayfa yenilendiyse adresteki seçim yok sayılır; ziyaretçi banner'dan yeniden seçer.
// Paylaşılan bağlantılar ve blogdan geri dönüş bundan etkilenmez.
export function isHomeReload() {
  if (reloadHandled) return false;
  const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return nav?.type === "reload" && new URL(nav.name).pathname === "/";
}

function viewFromHash(): View | null {
  const { hash } = window.location;
  if (hash === "#sss") return "faq";
  return hash === hashOf.brand ? "brand" : hash === hashOf.creator ? "creator" : null;
}

// Giriş yalnızca banner'dır. Ziyaretçi bir taraf seçince buradaki içerik açılır;
// hangi bölümün kime göründüğünü çocuklardaki `group-data-[view=…]/home` sınıfları belirler.
export function HomeContent({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View | null>(null);
  const viewRef = useRef<View | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [scrollKey, setScrollKey] = useState(0);

  useEffect(() => {
    function show(next: View) {
      viewRef.current = next;
      setView(next);
      setScrollKey((k) => k + 1);
    }
    function onChoose(e: Event) {
      const role = (e as CustomEvent<RoleKey>).detail;
      // Adres seçimi taşır: paylaşılabilir ve blogdan geri dönünce içerik açık kalır.
      window.history.replaceState(null, "", hashOf[role]);
      show(role);
    }
    function onClick(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      const href = link?.getAttribute("href");
      if (href === "/#sss") {
        e.preventDefault();
        if (viewRef.current) document.getElementById("sss")?.scrollIntoView();
        else show("faq");
      } else if (href === "/" && !document.querySelector(".page-sheet")) {
        // Logo: banner'a geri dön.
        e.preventDefault();
        window.history.replaceState(null, "", "/");
        viewRef.current = null;
        setView(null);
        window.scrollTo({ top: 0 });
      }
    }
    window.addEventListener("choose-role", onChoose);
    window.addEventListener("click", onClick, true);
    function syncWithHash() {
      const next = viewFromHash();
      if (next && viewRef.current !== next) show(next);
    }
    window.addEventListener("hashchange", syncWithHash);
    const id = window.setTimeout(() => {
      if (isHomeReload()) {
        reloadHandled = true;
        window.history.replaceState(null, "", "/");
        window.scrollTo({ top: 0 });
      } else syncWithHash();
    }, 0);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("hashchange", syncWithHash);
      window.removeEventListener("choose-role", onChoose);
      window.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (!scrollKey) return;
    const target =
      viewRef.current === "faq" ? document.getElementById("sss") : rootRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    target?.focus({ preventScroll: true });
  }, [scrollKey]);

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      hidden={view === null}
      data-view={view ?? undefined}
      className="group/home outline-none"
    >
      {children}
    </div>
  );
}
