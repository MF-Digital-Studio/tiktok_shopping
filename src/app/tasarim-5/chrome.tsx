import Link from "next/link";
import { brand, footer } from "@/content/site";
import { CookieSettingsLink } from "../consent";
import { En } from "./en";
import { display, sticker } from "./ui";

const navLink =
  "rounded-full border-2 border-[#FFFFFF] px-3 py-1 hover:bg-[#FE2C55] hover:text-[#010101] focus-visible:bg-[#FE2C55] focus-visible:text-[#010101] focus-visible:outline-none";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between border-b-2 border-[#FFFFFF]/30 bg-[#010101] px-5 py-3 [--sh:#010101]">
      <Link
        href="/tasarim-5"
        className={`${display} ${sticker} -rotate-2 bg-[#25F4EE] px-3 py-1 text-lg shadow-[3px_3px_0_#FE2C55] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FE2C55]`}
      >
        <En>{brand}</En>
      </Link>
      <nav className="flex gap-3 text-sm font-medium">
        <Link href="/tasarim-5/blog" className={navLink}>
          Blog
        </Link>
        <Link href="/tasarim-5#sss" className={navLink}>
          Sık sorulanlar
        </Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#010101] bg-[#FE2C55] text-[#010101]">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-6 text-xs font-bold">
        <span>{footer.left}</span>
        <span className="flex gap-4">
          <span>{footer.right}</span>
          <Link
            href="/tasarim-5/gizlilik"
            className="underline underline-offset-4 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#010101]"
          >
            Gizlilik
          </Link>
          <CookieSettingsLink />
        </span>
      </div>
    </footer>
  );
}
