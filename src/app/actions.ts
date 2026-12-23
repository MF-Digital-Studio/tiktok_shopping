"use server";

import { formCopy, formDefs, MULTI_SEPARATOR, type FieldDef, type FormType } from "@/content/forms";
import { renderApplicationEmail } from "@/lib/application-email";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  values?: Record<string, string>;
};

const FORMATS: Partial<Record<FieldDef["type"], RegExp>> = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  tel: /^\+?[\d\s()-]{7,}$/,
  number: /^\d[\d.,\s]*$/,
  date: /^\d{4}-\d{2}-\d{2}$/,
};

function isValid(field: FieldDef, value: string): boolean {
  if (value === "") return Boolean(field.optional);
  if (value.length > field.maxLength) return false;
  if (field.options) {
    const picked = field.type === "multi" ? value.split(MULTI_SEPARATOR) : [value];
    return picked.every((v) => field.options!.includes(v));
  }
  return FORMATS[field.type]?.test(value) ?? true;
}

function isFormType(value: unknown): value is FormType {
  return value === "brand" || value === "creator";
}

export async function submitApplication(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const type = formData.get("type");
  if (!isFormType(type)) {
    return { status: "error", message: formCopy.errorGeneric };
  }

  // Bot tuzağı: gerçek kullanıcı bu gizli alanı görmez, doldurmaz.
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "success" };
  }

  const def = formDefs[type];
  const fields = def.sections.flatMap((section) => section.fields);
  const values: Record<string, string> = {};
  for (const field of fields) {
    values[field.name] =
      field.type === "multi"
        ? [...new Set(formData.getAll(field.name).map(String))].join(MULTI_SEPARATOR)
        : String(formData.get(field.name) ?? "").replace(/\r\n/g, "\n").trim();
  }

  const invalid = fields.find((field) => !isValid(field, values[field.name]));
  if (invalid) {
    return { status: "error", message: `${formCopy.errorField} ${invalid.label}`, values };
  }
  if (def.requireNotice && formData.get("notice") !== "on") {
    return { status: "error", message: formCopy.errorNotice, values };
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.APPLICATION_TO_EMAIL;
  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      // Yerelde anahtar yokken akışı denemek için gönderim taklit edilir.
      console.log("[başvuru - taklit]", type, values);
      return { status: "success", values };
    }
    console.error("RESEND_API_KEY veya APPLICATION_TO_EMAIL tanımlı değil.");
    return { status: "error", message: formCopy.errorGeneric, values };
  }

  const fullName = [values.name, values.surname].filter(Boolean).join(" ");
  const { html, text } = renderApplicationEmail({
    kind: type,
    title: def.title,
    name: fullName,
    sections: def.sections
      .map((section) => ({
        title: section.title,
        fields: section.fields
          .filter((f) => values[f.name] !== "")
          .map((f) => ({
            label: f.label,
            value:
              f.type === "date" ? values[f.name].split("-").reverse().join(".") : values[f.name],
            half: f.half,
          })),
      }))
      .filter((section) => section.fields.length > 0),
    replyTo: values.email,
  });
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        process.env.MAIL_FROM ?? "TikTok Shop Ajans <onboarding@resend.dev>",
      to: [to],
      reply_to: values.email,
      subject: `${def.subject}: ${fullName}`.replace(/[\r\n]+/g, " "),
      html,
      text,
    }),
  });

  if (!response.ok) {
    console.error("Resend hatası", response.status, await response.text());
    return { status: "error", message: formCopy.errorGeneric, values };
  }

  return { status: "success", values };
}
