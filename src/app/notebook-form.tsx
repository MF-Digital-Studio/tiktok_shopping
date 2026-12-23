"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  formCopy,
  formDefs,
  type FormType,
} from "@/content/forms";
import { submitApplication, type FormState } from "./actions";
import { En } from "./en";
import { display, sticker } from "./ui";

const accent: Record<FormType, string> = {
  brand: "bg-[#FE2C55]",
  creator: "bg-[#25F4EE]",
};

const CONFETTI = [
  { x: -150, y: -90, r: 200, c: "bg-[#FE2C55]", s: "size-3" },
  { x: 140, y: -110, r: -160, c: "bg-[#25F4EE]", s: "size-4 rounded-full" },
  { x: -90, y: -150, r: 120, c: "bg-[#010101]", s: "size-2" },
  { x: 70, y: -160, r: -240, c: "bg-[#FE2C55]", s: "size-2.5 rounded-full" },
  { x: 200, y: -30, r: 180, c: "bg-[#010101]", s: "size-3" },
  { x: -200, y: -20, r: -120, c: "bg-[#25F4EE]", s: "size-3" },
  { x: -120, y: 40, r: 260, c: "bg-[#25F4EE]", s: "size-2.5 rounded-full" },
  { x: 150, y: 50, r: -200, c: "bg-[#FE2C55]", s: "size-3" },
  { x: 20, y: -130, r: 90, c: "bg-[#25F4EE]", s: "size-2" },
  { x: -40, y: 70, r: -90, c: "bg-[#010101]", s: "size-2.5 rounded-full" },
];

const NEXT_STEPS = [
  "Başvurunu inceliyoruz.",
  "Sana e-postayla dönüyoruz.",
  "Birlikte ilk adımı planlıyoruz.",
];

const cardShadow: Record<FormType, string> = {
  brand: "shadow-[5px_5px_0_#FE2C55]",
  creator: "shadow-[5px_5px_0_#25F4EE]",
};

const fieldClass =
  "mt-1 block h-12 w-full scroll-mt-28 scroll-mb-10 rounded-none border-0 border-b-2 border-[#010101]/70 bg-transparent px-1 text-base placeholder:text-[#010101]/45 focus:border-[#FE2C55] focus:bg-[#25F4EE]/40 focus:outline-none";

const initialState: FormState = { status: "idle" };

type Props = {
  type: FormType;
  onClose: () => void;
};

export function NotebookForm({ type, onClose }: Props) {
  const def = formDefs[type];
  const [state, formAction, pending] = useActionState(
    submitApplication,
    initialState,
  );
  const headingRef = useRef<HTMLHeadingElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      // Gönder düğmesi aşağıda; onay ekranı baştan görünsün.
      statusRef.current?.closest("[role=dialog]")?.scrollTo({ top: 0 });
      statusRef.current?.focus({ preventScroll: true });
    }
  }, [state.status]);

  return (
    <div className="relative mx-auto w-full max-w-2xl px-6 pt-4 pb-10 pl-[4.25rem] md:py-12 md:pl-20 [--sh:#010101]">
      <button
        type="button"
        onClick={onClose}
        className={`${sticker} sticky top-3 z-10 mb-4 ml-auto block min-h-11 -rotate-2 rounded-full bg-[#FFFFFF] px-4 py-1 text-sm md:static md:mb-6 md:ml-0 md:min-h-0 md:px-3 font-bold hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#FE2C55]`}
      >
        ← {formCopy.back}
      </button>

      {state.status === "success" ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="status"
          className="relative py-6 outline-none md:py-10"
        >
          <div className="relative inline-block">
            <p
              className={`${display} done-stamp inline-block border-4 border-[#FE2C55] bg-[#FFFFFF] px-5 py-2 text-6xl text-[#FE2C55] shadow-[6px_6px_0_#010101] md:text-7xl`}
            >
              {formCopy.successTitle}
            </p>
            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2">
              {CONFETTI.map((p, i) => (
                <span
                  key={i}
                  className={`done-confetti absolute ${p.s} ${p.c}`}
                  style={{
                    "--cx": `${p.x}px`,
                    "--cy": `${p.y}px`,
                    "--cr": `${p.r}deg`,
                    animationDelay: `${280 + i * 25}ms`,
                  } as React.CSSProperties}
                />
              ))}
            </span>
          </div>

          <p className="done-rise mt-8 max-w-md text-lg font-bold" style={{ animationDelay: "350ms" }}>
            {formCopy.successText}
          </p>

          <div
            className={`${sticker} done-rise mt-6 max-w-sm rotate-1 bg-[#FFFFFF] p-4 ${cardShadow[type]}`}
            style={{ animationDelay: "500ms" }}
          >
            <p className="text-xs font-bold tracking-wider uppercase">
              {def.subject}
            </p>
            {state.values?.name && (
              <p className="mt-2 text-lg font-bold">{state.values.name}</p>
            )}
            {state.values?.email && (
              <p className="text-sm break-all">{state.values.email}</p>
            )}
          </div>

          <ol className="done-rise mt-6 grid max-w-sm gap-2" style={{ animationDelay: "650ms" }}>
            {NEXT_STEPS.map((step, i) => (
              <li key={step} className="flex items-center gap-3 text-sm font-medium">
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-full border-2 border-[#010101] text-xs font-bold ${accent[type]}`}
                >
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>

          <button
            type="button"
            onClick={onClose}
            className={`${sticker} done-rise mt-8 min-h-11 -rotate-1 bg-[#010101] px-5 py-2 text-sm font-bold !text-[#FFFFFF] hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#FE2C55]`}
            style={{ animationDelay: "800ms" }}
          >
            {formCopy.close}
          </button>
        </div>
      ) : (
        <form action={formAction} className="grid gap-5">
          <input type="hidden" name="type" value={type} />
          <div className="sr-only" aria-hidden="true">
            <label>
              Bu alanı boş bırak
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div>
            <h2
              ref={headingRef}
              tabIndex={-1}
              className={`${display} ${sticker} inline-block -rotate-1 px-3 py-1 text-2xl shadow-[4px_4px_0_#010101] outline-none md:px-4 md:text-4xl ${accent[type]}`}
            >
              {def.title}
            </h2>
            <p className="mt-3 text-sm">{def.intro}</p>
          </div>

          {def.fields.map((field, i) => (
            <label key={field.name} className="block">
              <span className="text-xs font-bold tracking-wider uppercase">
                <En>{field.label}</En>
              </span>
              {field.optional && (
                <span className="ml-2 text-xs text-[#010101]/60">isteğe bağlı</span>
              )}
              {field.type === "select" ? (
                <select
                  // Gönderim hatasında React seçimi sıfırlamasın.
                  key={state.values?.[field.name]}
                  name={field.name}
                  required={!field.optional}
                  defaultValue={state.values?.[field.name] ?? ""}
                  className={fieldClass}
                >
                  <option value="" disabled>
                    {field.placeholder}
                  </option>
                  {field.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  name={field.name}
                  type={field.type}
                  required={!field.optional}
                  maxLength={field.maxLength}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  autoCapitalize={field.autoCapitalize}
                  inputMode={field.inputMode}
                  spellCheck={field.autoCapitalize === "none" ? false : undefined}
                  enterKeyHint={i === def.fields.length - 1 ? "send" : undefined}
                  defaultValue={state.values?.[field.name]}
                  className={fieldClass}
                />
              )}
            </label>
          ))}

          {state.status === "error" && (
            <p role="alert" className="inline-block bg-[#FE2C55] px-2 py-1 text-sm font-bold text-[#010101]">
              {state.message}
            </p>
          )}

          <p className="max-w-md text-xs leading-relaxed">
            Bilgilerin yalnızca başvurunu değerlendirmek için işlenir.{" "}
            <a
              href="/gizlilik"
              target="_blank"
              rel="noopener"
              className="font-bold underline decoration-[#FE2C55] decoration-2 underline-offset-2"
            >
              Aydınlatma metnini
            </a>{" "}
            okuyabilirsin.
          </p>

          <div>
            <button
              type="submit"
              aria-disabled={pending}
              onClick={(e) => {
                if (pending) e.preventDefault();
              }}
              className={`${sticker} ${display} -rotate-1 px-5 py-3 text-xl whitespace-nowrap shadow-[5px_5px_0_#010101] md:px-6 md:text-2xl hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FE2C55] ${accent[type]}`}
            >
              {pending ? formCopy.sending : formCopy.submit}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
