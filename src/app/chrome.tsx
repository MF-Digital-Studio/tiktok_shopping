import Link from "next/link";
import { blog, brand, footer } from "@/content/site";
import { CookieSettingsLink } from "./consent";
import { En } from "./en";
import { ApplyBar } from "./apply-bar";
import { display, dots, sticker } from "./ui";

const navLink =
  "rounded-full border-2 border-[#FFFFFF] px-3 py-1 whitespace-nowrap hover:bg-[#FE2C55] hover:text-[#010101] focus-visible:bg-[#FE2C55] focus-visible:text-[#010101] focus-visible:outline-none";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between gap-3 border-b-2 border-[#FFFFFF]/30 bg-[#010101] px-4 py-3 sm:px-5 [--sh:#010101]">
      <Link
        href="/"
        className={`${display} ${sticker} -rotate-2 bg-[#25F4EE] px-2.5 py-1 text-base whitespace-nowrap sm:px-3 sm:text-lg shadow-[3px_3px_0_#FE2C55] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FE2C55]`}
      >
        <En>{brand}</En>
      </Link>
      <nav className="flex shrink-0 gap-2 text-sm font-medium sm:gap-3">
        <Link href="/blog" className={navLink}>
          Blog
        </Link>
        <Link href="/#sss" className={navLink} aria-label="Sık sorulanlar (SSS)">
          <span className="sm:hidden">SSS</span>
          <span className="hidden sm:inline">Sık sorulanlar</span>
        </Link>
      </nav>
    </header>
  );
}

const footerCta = `${sticker} ${display} px-4 py-2.5 text-lg whitespace-nowrap hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#010101] sm:text-xl`;

const footerLink =
  "inline-block py-1.5 font-medium decoration-2 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none";

export function SiteFooter() {
  return (
    <footer>
      <div className={`bg-[#FE2C55] text-[#010101] [--sh:#010101] ${dots}`}>
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:py-20">
          <div>
            <h2
              className={`${display} text-[clamp(2rem,10vw,4.25rem)] leading-[1.02]`}
            >
              {footer.title.map((line) => (
                <span key={line} className="block">
                  {line}{" "}
                </span>
              ))}
            </h2>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/#basvuru-brand" className={`${footerCta} -rotate-1 bg-[#FFFFFF]`}>
                {footer.brandCta}
              </Link>
              <Link href="/#basvuru-creator" className={`${footerCta} rotate-1 bg-[#25F4EE]`}>
                {footer.creatorCta}
              </Link>
            </div>
          </div>

          <nav aria-label="Rehberler" className="border-t-2 border-[#010101] pt-4">
            <p className={`${display} mb-1 text-xl`}>Önce biraz oku</p>
            <ul>
              {blog.posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className={footerLink}>
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="bg-[#010101] text-xs text-[#FFFFFF]/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-5">
          <p>
            <span className="font-bold text-[#FFFFFF]">{footer.domain}</span>
            <span className="mt-1 block sm:mt-0 sm:ml-3 sm:inline">{footer.note}</span>
          </p>
          <div className="flex gap-5">
            <Link href="/#sss" className={footerLink}>
              Sık sorulanlar
            </Link>
            <Link href="/gizlilik" className={footerLink}>
              Gizlilik
            </Link>
            <CookieSettingsLink />
          </div>
        </div>
      </div>
      <ApplyBar />
    </footer>
  );
}
