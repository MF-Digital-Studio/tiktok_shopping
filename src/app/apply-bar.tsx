"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { display } from "./ui";

const half = `${display} flex min-h-14 flex-1 items-center justify-center text-xl text-[#010101] focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#010101]`;

// Yalnızca mobil: ilk ekran geçilince belirir, alt bilgideki düğmeler görününce çekilir.
// Alt bilginin içinde durmalı; konumunu ondan okur.
export function ApplyBar() {
  const ref = useRef<HTMLElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const footer = ref.current?.closest("footer");
    if (!footer) return;
    function update() {
      const vh = window.innerHeight;
      setShow(window.scrollY > vh - 100 && footer!.getBoundingClientRect().top > vh);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav
      ref={ref}
      aria-label="Hızlı başvuru"
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-30 flex border-t-2 border-[#010101] bg-[#010101] pb-[env(safe-area-inset-bottom)] transition-transform duration-200 motion-reduce:transition-none md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link href="/#basvuru-brand" className={`${half} border-r-2 border-[#010101] bg-[#FE2C55]`}>
        Markayım<span className="sr-only">, başvur</span>
      </Link>
      <Link href="/#basvuru-creator" className={`${half} bg-[#25F4EE]`}>
        Creator’ım<span className="sr-only">, başvur</span>
      </Link>
    </nav>
  );
}
