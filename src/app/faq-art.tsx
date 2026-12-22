import { display, sticker } from "./ui";

// SSS bölümünün sağındaki çıkartma kolajı. Süs amaçlı, ekran okuyuculardan gizli.
export function FaqArt() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto hidden aspect-[4/5] w-full max-w-md select-none lg:block [container-type:inline-size] [--sh:#010101]"
    >
      {/* Arkadaki yıldız patlaması */}
      <svg
        viewBox="0 0 200 200"
        className="absolute -top-2 right-0 w-[58%] rotate-12 animate-[faq-spin_30s_linear_infinite] motion-reduce:animate-none"
      >
        <polygon
          points="100,4 118,50 166,34 150,82 196,100 150,118 166,166 118,150 100,196 82,150 34,166 50,118 4,100 50,82 34,34 82,50"
          fill="#25F4EE"
          stroke="#010101"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>

      {/* Büyük soru işareti kartı */}
      <div
        className={`${sticker} absolute top-[14%] left-[10%] grid h-[52%] w-[62%] rotate-[-5deg] place-items-center bg-[#FFFFFF] shadow-[10px_10px_0_#FE2C55]`}
      >
        <span
          className={`${display} text-[58cqw] leading-[0.8] pt-[4cqw] text-[#010101] [text-shadow:0.02em_0.02em_0_#25F4EE]`}
        >
          ?
        </span>
      </div>

      {/* Konuşma balonları */}
      <div
        className={`${sticker} ${display} absolute top-[4%] left-[2%] -rotate-[9deg] rounded-2xl rounded-bl-none bg-[#25F4EE] px-[4.5cqw] py-[1.5cqw] text-[8.5cqw] shadow-[5px_5px_0_#FE2C55]`}
      >
        Nasıl?
      </div>
      <div
        className={`${sticker} ${display} absolute right-[2%] bottom-[30%] rotate-[7deg] rounded-2xl rounded-br-none bg-[#FE2C55] px-[4.5cqw] py-[1.5cqw] text-[8.5cqw] shadow-[5px_5px_0_#25F4EE]`}
      >
        Sor!
      </div>
      <div
        className={`${sticker} ${display} absolute bottom-[8%] left-[34%] -rotate-[3deg] rounded-full bg-[#FFFFFF] px-[5cqw] py-[1.5cqw] text-[6.5cqw] whitespace-nowrap shadow-[5px_5px_0_#25F4EE]`}
      >
        Cevap burada
      </div>

      {/* Alışveriş çantası */}
      <svg
        viewBox="0 0 120 130"
        className="absolute bottom-[4%] left-[2%] w-[26%] rotate-[-8deg]"
      >
        <path
          d="M38 44V32a22 22 0 0 1 44 0v12"
          fill="none"
          stroke="#010101"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M38 44V32a22 22 0 0 1 44 0v12"
          fill="none"
          stroke="#25F4EE"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect x="10" y="44" width="100" height="76" rx="6" fill="#FE2C55" stroke="#010101" strokeWidth="4" />
        <rect x="16" y="50" width="100" height="76" rx="6" fill="none" />
        <path d="M60 68v32M44 84h32" stroke="#010101" strokeWidth="8" strokeLinecap="round" />
      </svg>

      {/* Küçük süsler */}
      <span className="absolute top-[56%] right-[4%] size-5 rounded-full border-2 border-[#010101] bg-[#25F4EE]" />
      <span className="absolute top-[40%] left-0 size-4 rotate-45 border-2 border-[#010101] bg-[#FE2C55]" />
      <span className="absolute right-[18%] bottom-[2%] size-6 rotate-12 border-2 border-[#010101] bg-[#FFFFFF]" />
    </div>
  );
}
