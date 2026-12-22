"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { RoleContent, RoleKey } from "@/content/site";
import { En } from "./en";
import { display } from "./ui";

const STEP_MS = 6000;

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
const INK = "#010101";
const WHITE = "#FFFFFF";
const PINK = "#FE2C55";
const CYAN = "#25F4EE";

function Bottle({ fill, x, y, scale = 1 }: { fill: string; x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-13" y="-58" width="26" height="15" rx="4" fill={INK} />
      <rect x="-15" y="-45" width="30" height="9" rx="2" fill={INK} />
      <rect x="-23" y="-38" width="46" height="94" rx="13" fill={fill} stroke={INK} strokeWidth="3" />
      <rect x="-15" y="-30" width="6" height="68" rx="3" fill={WHITE} opacity=".4" />
      <text x="3" y="14" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>AKIŞ</text>
      <text x="3" y="26" textAnchor="middle" fontSize="6" fontWeight="700" fill={INK}>500 ML</text>
    </g>
  );
}

function Spark({ x, y, d, s = 1 }: { x: number; y: number; d: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className="ph-obj ph-twinkle"
        style={{ animationDelay: `${d}ms` }}
        d="M0-12 L3-3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3-3Z"
        fill={INK}
      />
    </g>
  );
}

function Toast({ text, accent }: { text: string; accent: string }) {
  return (
    <g className="ph-obj ph-slide" style={{ animationDelay: "500ms" }}>
      <rect x="22" y="142" width="156" height="34" rx="10" fill={WHITE} stroke={INK} strokeWidth="3" />
      <circle cx="42" cy="159" r="9" fill={accent} stroke={INK} strokeWidth="2" />
      <path d="M37.5 159.5l3.2 3.2 6-6.4" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="58" y="164" fontSize="13" fontWeight="800" fill={INK}>{text}</text>
    </g>
  );
}

function Scene({ role, step }: { role: RoleKey; step: number }) {
  const brand = role === "brand";
  const bottle = brand ? PINK : CYAN;
  const accent = brand ? PINK : CYAN;
  let body: ReactNode;

  if (step === 0 && !brand) {
    body = (
      <>
        <path d="M70 108v-14a30 30 0 0 1 60 0v14" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <g className="ph-obj ph-rise">
          <Bottle fill={bottle} x={100} y={86} />
        </g>
        <rect x="46" y="112" width="108" height="66" rx="12" fill={INK} />
        <rect x="46" y="124" width="108" height="6" fill={WHITE} opacity=".25" />
        <circle cx="100" cy="150" r="7" fill={CYAN} />
      </>
    );
  } else if (step === 0 && brand) {
    body = (
      <>
        <rect x="26" y="150" width="148" height="9" rx="3" fill={INK} />
        <Bottle fill={WHITE} x={52} y={118} scale={0.5} />
        <Bottle fill={WHITE} x={148} y={118} scale={0.5} />
        <g className="ph-obj ph-wobble">
          <Bottle fill={bottle} x={100} y={100} scale={0.85} />
        </g>
        <g className="ph-obj ph-pop" style={{ animationDelay: "450ms" }}>
          <circle cx="152" cy="46" r="17" fill={CYAN} stroke={INK} strokeWidth="3" />
          <path d="M152 38v16M144 46h16" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        </g>
        <path d="M118 62l22-10" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" />
      </>
    );
  } else if (step === 1 && !brand) {
    body = (
      <>
        <g className="ph-obj ph-wobble">
          <Bottle fill={bottle} x={100} y={96} />
        </g>
        <Spark x={50} y={52} d={0} s={1.2} />
        <Spark x={152} y={44} d={400} />
        <Spark x={160} y={120} d={800} s={1.3} />
        <Spark x={42} y={128} d={1200} s={0.8} />
        <g className="ph-obj ph-pop" style={{ animationDelay: "300ms" }} transform="rotate(8 150 160)">
          <rect x="118" y="148" width="64" height="24" rx="12" fill={WHITE} stroke={INK} strokeWidth="3" />
          <text x="150" y="164" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>NUMUNE</text>
        </g>
      </>
    );
  } else if (step === 1 && brand) {
    body = (
      <>
        <g className="ph-obj ph-drop" style={{ animationDelay: "150ms" }}>
          <Bottle fill={bottle} x={100} y={82} scale={0.8} />
        </g>
        <rect x="52" y="112" width="96" height="62" rx="4" fill={WHITE} stroke={INK} strokeWidth="3" />
        <path d="M52 128h96" stroke={INK} strokeWidth="3" />
        <text x="100" y="156" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>NUMUNE</text>
        <rect className="ph-lid" x="52" y="100" width="96" height="14" rx="3" fill={CYAN} stroke={INK} strokeWidth="3" />
        <g className="ph-obj ph-pop" style={{ animationDelay: "1300ms" }}>
          <path d="M158 70c-8-10-24 0-14 12l14 12 14-12c10-12-6-22-14-12z" fill={PINK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        </g>
      </>
    );
  } else if (step === 2) {
    body = (
      <>
        <rect x="58" y="14" width="84" height="164" rx="16" fill={WHITE} stroke={INK} strokeWidth="4" />
        <circle cx="100" cy="26" r="3.5" fill={INK} />
        <g className="ph-obj ph-wobble">
          <Bottle fill={bottle} x={100} y={92} scale={0.82} />
        </g>
        <g className="ph-obj ph-pulse">
          <rect x="63" y="148" width="74" height="22" rx="11" fill={INK} />
          <text x="100" y="162.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={WHITE}>Termosu incele</text>
        </g>
        {brand ? (
          <circle className="ph-obj ph-ring" cx="100" cy="158" r="22" fill="none" stroke={INK} strokeWidth="3" />
        ) : (
          <g>
            <circle className="ph-blink" cx="72" cy="40" r="4.5" fill={PINK} />
            <text x="81" y="43.5" fontSize="9" fontWeight="800" fill={INK}>REC</text>
          </g>
        )}
      </>
    );
  } else {
    body = (
      <>
        <Bottle fill={bottle} x={100} y={80} scale={0.85} />
        {[62, 96, 130].map((cx, i) => (
          <g key={cx} className="ph-obj ph-coin" style={{ animationDelay: `${i * 520}ms` }}>
            <circle cx={cx} cy="128" r="11" fill={WHITE} stroke={INK} strokeWidth="2.5" />
            <text x={cx} y="132.5" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>₺</text>
          </g>
        ))}
        <Toast text={brand ? "Sipariş alındı" : "Uygun satış"} accent={accent} />
      </>
    );
  }

  return (
    <svg viewBox="0 0 200 190" aria-hidden="true" className="size-full">
      {body}
    </svg>
  );
}

// 24 saniyelik "termos" hikâyesi: 4 adım × 6 sn, kodla çizilmiş ve animasyonlu.
export function PhoneDemo({ role }: { role: RoleContent }) {
  const { phone } = role;
  const total = phone.steps.length;
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !paused && !reduced;
  const current = phone.steps[step];
  const bg = role.key === "brand" ? "bg-[#25F4EE]" : "bg-[#FE2C55]";
  const ring = role.key === "brand" ? "shadow-[8px_8px_0_#FE2C55]" : "shadow-[8px_8px_0_#25F4EE]";

  return (
    <figure className="mx-auto w-full max-w-[17rem]">
      <div
        ref={rootRef}
        className={`relative aspect-[9/16] overflow-hidden rounded-[2rem] border-4 border-[#FFFFFF] bg-[#010101] ${ring}`}
      >
        <div className={`absolute inset-x-0 top-0 h-[68%] ${bg}`} />

        <div className="relative px-4 pt-4 text-[#010101]">
          <p className="text-[0.6rem] font-bold tracking-widest uppercase"><En>{phone.label}</En></p>
          <div className="mt-2 grid grid-cols-4 gap-1">
            {phone.steps.map((s, i) => (
              <button
                key={s.scene}
                type="button"
                onClick={() => setStep(i)}
                aria-label={`Adım ${i + 1}: ${s.scene}`}
                aria-current={i === step}
                className="group h-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#010101]"
              >
                <span className="block h-1 overflow-hidden rounded-full bg-[#010101]/25">
                  {i < step || (i === step && !running && reduced) ? (
                    <span className="block h-full w-full bg-[#010101]" />
                  ) : i === step ? (
                    <span
                      key={`${step}-${role.key}`}
                      className="block h-full w-full origin-left bg-[#010101]"
                      style={{
                        animationName: "seg-fill",
                        animationDuration: `${STEP_MS}ms`,
                        animationTimingFunction: "linear",
                        animationFillMode: "both",
                        animationPlayState: running ? "running" : "paused",
                      }}
                      onAnimationEnd={() => setStep((s) => (s + 1) % total)}
                    />
                  ) : null}
                </span>
              </button>
            ))}
          </div>
          <p key={current.scene} className={`${display} ph-obj ph-slide mt-3 text-3xl leading-none`}>
            {current.scene}
          </p>
        </div>

        <div className="absolute inset-x-3 top-[24%] bottom-[34%]">
          <Scene key={`${role.key}-${step}`} role={role.key} step={step} />
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-[#010101] py-3 pr-14 pl-4">
          <p className="text-xs font-bold text-[#25F4EE]">{current.captionLabel}</p>
          <p className="mt-1 min-h-[4.2em] text-xs leading-snug text-[#FFFFFF]">{current.captionText}</p>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Hikâyeyi oynat" : "Hikâyeyi duraklat"}
          className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full border-2 border-[#010101] bg-[#FFFFFF] text-[0.6rem] font-bold text-[#010101] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#FE2C55]"
        >
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
      <figcaption className="mt-4 text-center text-xs font-bold">{phone.note}</figcaption>
    </figure>
  );
}
