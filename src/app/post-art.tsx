import type { ReactNode } from "react";

const INK = "#010101";
const WHITE = "#FFFFFF";
const PINK = "#FE2C55";
const CYAN = "#25F4EE";

function Flask({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-13" y="-114" width="26" height="16" rx="4" fill={INK} />
      <rect x="-16" y="-101" width="32" height="9" rx="2" fill={INK} />
      <rect x="-23" y="-94" width="46" height="94" rx="12" fill={fill} stroke={INK} strokeWidth="3.5" />
      <rect x="-14" y="-84" width="6" height="62" rx="3" fill={INK} opacity=".18" />
    </g>
  );
}

function Coin({ x, y, r = 17 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x + 3} cy={y + 3} r={r} fill={INK} />
      <circle cx={x} cy={y} r={r} fill={WHITE} stroke={INK} strokeWidth="3.5" />
      <text x={x} y={y + r * 0.38} textAnchor="middle" fontSize={r * 1.1} fontWeight="800" fill={INK}>₺</text>
    </g>
  );
}

// Marka: rafta duran ürün, mağaza ekranına çıkıyor.
const shelf = (
  <>
    <rect x="18" y="156" width="166" height="11" rx="3" fill={INK} />
    <path d="M38 167v18M164 167v18" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    <Flask x={48} y={156} s={0.72} fill={WHITE} />
    <Flask x={100} y={156} s={1.02} fill={CYAN} />
    <Flask x={152} y={156} s={0.72} fill={WHITE} />
    <g transform="rotate(5 250 100)">
      <rect x="211" y="25" width="88" height="158" rx="14" fill={INK} />
      <rect x="206" y="20" width="88" height="158" rx="14" fill={WHITE} stroke={INK} strokeWidth="4" />
      <rect x="216" y="34" width="68" height="78" rx="5" fill={CYAN} stroke={INK} strokeWidth="3" />
      <Flask x={250} y={107} s={0.58} fill={WHITE} />
      <path d="M217 125h44M217 136h28" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="216" y="147" width="68" height="20" rx="10" fill={INK} />
      <text x="250" y="161" textAnchor="middle" fontSize="11" fontWeight="800" fill={WHITE}>Satın al</text>
    </g>
  </>
);

// Affiliate: serum, ürün bağlantısı ve komisyon.
const affiliate = (
  <>
    <g transform="rotate(-6 88 110)">
      <rect x="77" y="20" width="22" height="32" rx="10" fill={PINK} stroke={INK} strokeWidth="3.5" />
      <rect x="69" y="48" width="38" height="20" rx="3" fill={INK} />
      <rect x="52" y="68" width="72" height="104" rx="14" fill={WHITE} stroke={INK} strokeWidth="4" />
      <path d="M88 68v52" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M54 126h68v32a12 12 0 0 1-12 12H66a12 12 0 0 1-12-12z" fill={PINK} />
      <text x="88" y="153" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>SERUM</text>
    </g>
    <path d="M132 92c24-22 34-22 50-14" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" />
    <g transform="rotate(4 238 76)">
      <rect x="183" y="55" width="118" height="44" rx="22" fill={INK} />
      <rect x="179" y="51" width="118" height="44" rx="22" fill={WHITE} stroke={INK} strokeWidth="3.5" />
      <g transform="translate(204 73) rotate(-40)" fill="none" stroke={INK} strokeWidth="4">
        <rect x="-14" y="-6" width="17" height="12" rx="6" />
        <rect x="-3" y="-6" width="17" height="12" rx="6" />
      </g>
      <text x="254" y="78" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>Ürüne git</text>
    </g>
    <Coin x={190} y={150} />
    <Coin x={232} y={138} r={20} />
    <Coin x={278} y={152} />
  </>
);

// LIVE: yayındaki telefon, doğrayıcı ve sohbet balonları.
const live = (
  <>
    <rect x="104" y="10" width="112" height="182" rx="18" fill={WHITE} stroke={CYAN} strokeWidth="4" />
    <rect x="116" y="23" width="46" height="21" rx="5" fill={PINK} />
    <text x="139" y="38" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>LIVE</text>
    <path d="M160 84V68" stroke={INK} strokeWidth="4" />
    <rect x="142" y="56" width="36" height="13" rx="6.5" fill={INK} />
    <rect x="122" y="84" width="76" height="17" rx="6" fill={PINK} stroke={INK} strokeWidth="3.5" />
    <path d="M127 101h66l-7 50a8 8 0 0 1-8 7h-36a8 8 0 0 1-8-7z" fill={CYAN} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M160 101v46M160 122l-17-7M160 134l18-8" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    <g fill={WHITE} stroke={INK} strokeWidth="2.5">
      <rect x="138" y="142" width="10" height="10" rx="2" transform="rotate(15 143 147)" />
      <rect x="170" y="140" width="10" height="10" rx="2" transform="rotate(-20 175 145)" />
    </g>
    <path d="M118 172h84" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    <g transform="rotate(-4 58 62)">
      <path d="M14 42h84a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H42l-14 13V82H14a8 8 0 0 1-8-8V50a8 8 0 0 1 8-8z" fill={CYAN} />
      <text x="56" y="67" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Yıkaması?</text>
    </g>
    <g transform="rotate(4 262 118)">
      <path d="M222 98h84a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8h-14v13l-14-13h-56a8 8 0 0 1-8-8v-24a8 8 0 0 1 8-8z" fill={PINK} />
      <text x="264" y="123" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Tekrar dene!</text>
    </g>
    <path d="M262 62c-12-15-34 1-19 17l19 17 19-17c15-16-7-32-19-17z" transform="translate(74 6) scale(.72)" fill={PINK} />
    <path d="M262 62c-12-15-34 1-19 17l19 17 19-17c15-16-7-32-19-17z" transform="translate(-116 96) scale(.62)" fill={WHITE} />
  </>
);

const art: Record<string, { bg: string; scene: ReactNode }> = {
  "markalar-icin-tiktok-shop-nasil-calisir": { bg: "bg-[#FE2C55]", scene: shelf },
  "tiktok-shop-affiliate-ile-komisyon-kazanmak": { bg: "bg-[#25F4EE]", scene: affiliate },
  "live-shopping-yayini-nasil-planlanir": { bg: "bg-[#010101]", scene: live },
};

export function PostArt({ slug, className = "" }: { slug: string; className?: string }) {
  const item = art[slug];
  if (!item) return null;
  return (
    <div className={`${item.bg} ${className}`}>
      <svg viewBox="0 0 320 200" aria-hidden="true" className="block w-full">
        {item.scene}
      </svg>
    </div>
  );
}
