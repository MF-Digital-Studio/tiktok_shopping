"use server";

import { formCopy, formDefs, type FormType } from "@/content/forms";
import { renderApplicationEmail } from "@/lib/application-email";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  const values: Record<string, string> = {};
  for (const field of def.fields) {
    values[field.name] = String(formData.get(field.name) ?? "").trim();
  }

  for (const field of def.fields) {
    const value = values[field.name];
    const missing = !value && !field.optional;
    const unknownOption = value !== "" && field.options && !field.options.includes(value);
    if (missing || unknownOption || value.length > field.maxLength) {
      return { status: "error", message: formCopy.errorRequired, values };
    }
  }
  if (!EMAIL_RE.test(values.email)) {
    return { status: "error", message: formCopy.errorEmail, values };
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

  const { html, text } = renderApplicationEmail({
    kind: type,
    title: def.title,
    fields: def.fields
      .filter((f) => values[f.name] !== "")
      .map((f) => ({ label: f.label, value: values[f.name] })),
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
      subject: `${def.subject}: ${values.name}`.replace(/[\r\n]+/g, " "),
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
