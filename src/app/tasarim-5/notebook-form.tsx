"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  formCopy,
  formDefs,
  type FormType,
} from "@/content/forms";
import { submitApplication, type FormState } from "./actions";
import { display, sticker } from "./ui";

const accent: Record<FormType, string> = {
  brand: "bg-[#FF6A13]",
  creator: "bg-[#7B2FF7] !text-[#F3EEE3]",
};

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
      statusRef.current?.focus({ preventScroll: true });
    }
  }, [state.status]);

  return (
    <div className="relative mx-auto w-full max-w-2xl px-6 py-8 pl-14 md:py-12 md:pl-20 [--sh:#0B0B0F]">
      <button
        type="button"
        onClick={onClose}
        className={`${sticker} mb-6 -rotate-2 rounded-full bg-[#F3EEE3] px-3 py-1 text-sm font-bold hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#7B2FF7]`}
      >
        ← {formCopy.back}
      </button>

      {state.status === "success" ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="status"
          className="py-10 outline-none"
        >
          <p
            className={`${display} inline-block -rotate-6 border-4 border-[#7B2FF7] px-5 py-2 text-6xl text-[#7B2FF7] md:text-7xl`}
          >
            {formCopy.successTitle}
          </p>
          <p className="mt-6 max-w-md text-lg">{formCopy.successText}</p>
          <button
            type="button"
            onClick={onClose}
            className={`${sticker} mt-8 rotate-1 bg-[#C8FF2E] px-4 py-2 text-sm font-bold hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#7B2FF7]`}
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
              className={`${display} ${sticker} inline-block -rotate-1 px-4 py-1 text-3xl shadow-[4px_4px_0_#0B0B0F] outline-none md:text-4xl ${accent[type]}`}
            >
              {def.title}
            </h2>
            <p className="mt-3 text-sm">{def.intro}</p>
          </div>

          {def.fields.map((field) => (
            <label key={field.name} className="block">
              <span className="text-xs font-bold tracking-wider uppercase">
                {field.label}
              </span>
              <input
                name={field.name}
                type={field.type}
                required
                maxLength={field.maxLength}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                defaultValue={state.values?.[field.name]}
                className="mt-1 block h-11 w-full border-0 border-b-2 border-[#0B0B0F]/70 bg-transparent px-1 text-base placeholder:text-[#0B0B0F]/45 focus:border-[#7B2FF7] focus:bg-[#C8FF2E]/40 focus:outline-none"
              />
            </label>
          ))}

          {state.status === "error" && (
            <p role="alert" className="text-sm font-bold text-[#7B2FF7]">
              {state.message}
            </p>
          )}

          <div>
            <button
              type="submit"
              aria-disabled={pending}
              onClick={(e) => {
                if (pending) e.preventDefault();
              }}
              className={`${sticker} ${display} -rotate-1 px-6 py-3 text-2xl shadow-[5px_5px_0_#0B0B0F] hover:rotate-0 focus-visible:rotate-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#7B2FF7] ${accent[type]}`}
            >
              {pending ? formCopy.sending : formCopy.submit}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
