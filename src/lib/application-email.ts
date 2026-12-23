// Başvuru e-postasının HTML ve düz metin hâli. Dış bağımlılığı yok.
// E-posta istemcileri için tablo düzeni ve satır içi stil kullanılır.
// TikTok paleti: siyah #010101 · beyaz #FFFFFF · turkuaz #25F4EE · kırmızı-pembe #FE2C55

export type EmailField = { label: string; value: string; half?: boolean };
export type EmailSection = { title?: string; fields: EmailField[] };

type Input = {
  kind: "brand" | "creator";
  title: string;
  name: string;
  sections: EmailSection[];
  replyTo: string;
  receivedAt?: Date;
};

const INK = "#010101";
const PAPER = "#FFFFFF";
const CYAN = "#25F4EE";
const PINK = "#FE2C55";

const DISPLAY = "Impact,'Arial Narrow Bold','Arial Black',Arial,sans-serif";
const BODY = "Arial,Helvetica,sans-serif";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cell(f: EmailField, attrs: string): string {
  return `
                <td valign="top" ${attrs}>
                  <div style="font-family:${BODY};font-size:11px;letter-spacing:1px;text-transform:uppercase;font-weight:bold;color:${INK};opacity:.7;">${escapeHtml(f.label)}</div>
                  <div style="font-family:${BODY};font-size:17px;line-height:1.4;font-weight:bold;color:${INK};margin-top:4px;word-break:break-word;">${escapeHtml(f.value).replace(/\n/g, "<br>")}</div>
                </td>`;
}

// Yan yana duran alanlar iki sütuna yerleşir; tek kalan satırı kaplar.
function renderRows(fields: EmailField[]): string {
  const rows: string[] = [];
  for (let i = 0; i < fields.length; i++) {
    const line = rows.length ? `border-top:2px dashed ${INK};` : "";
    const next = fields[i + 1];
    if (fields[i].half && next?.half) {
      rows.push(
        cell(fields[i], `width="50%" style="width:50%;padding:14px 10px 14px 0;${line}"`) +
          cell(next, `width="50%" style="width:50%;padding:14px 0 14px 10px;${line}"`),
      );
      i++;
    } else {
      rows.push(cell(fields[i], `colspan="2" style="padding:14px 0;${line}"`));
    }
  }
  return rows.map((r) => `
              <tr>${r}
              </tr>`).join("");
}

export function renderApplicationEmail({
  kind,
  title,
  name,
  sections,
  replyTo,
  receivedAt = new Date(),
}: Input): { html: string; text: string } {
  const band = kind === "brand" ? PINK : CYAN;
  const bandText = INK;
  const when = receivedAt.toLocaleString("tr-TR", {
    timeZone: "Europe/Istanbul",
    dateStyle: "long",
    timeStyle: "short",
  });
  const preheader = `${title}: ${name}`;
  const replySubject = encodeURIComponent(`Başvurun hakkında: ${title}`);
  const replyHref = `mailto:${encodeURIComponent(replyTo)}?subject=${replySubject}`;

  const rows = sections
    .map(
      (section) =>
        (section.title
          ? `
              <tr>
                <td colspan="2" style="padding:22px 0 6px;">
                  <span style="display:inline-block;background:${band};color:${INK};font-family:${DISPLAY};font-size:18px;letter-spacing:1px;padding:4px 10px;border:2px solid ${INK};">${escapeHtml(section.title)}</span>
                </td>
              </tr>`
          : "") + renderRows(section.fields),
    )
    .join("");

  const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:${INK};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${INK}" style="background:${INK};">
  <tr>
    <td align="center" style="padding:28px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
        <tr>
          <td style="padding:0 0 22px 4px;">
            <span style="display:inline-block;background:${CYAN};color:${INK};font-family:${DISPLAY};font-size:20px;letter-spacing:1px;text-transform:uppercase;padding:6px 12px;border:2px solid ${INK};box-shadow:4px 4px 0 ${PINK};">TikTok Shop Ajans</span>
          </td>
        </tr>
        <tr>
          <td bgcolor="${band}" style="background:${band};padding:28px 26px;border:2px solid ${INK};">
            <span style="display:inline-block;background:${PAPER};color:${INK};font-family:${BODY};font-size:12px;font-weight:bold;padding:4px 12px;border:2px solid ${INK};border-radius:999px;">Yeni başvuru</span>
            <div style="font-family:${DISPLAY};font-size:46px;line-height:1;text-transform:uppercase;color:${bandText};margin-top:16px;">${escapeHtml(title)}</div>
            <div style="font-family:${BODY};font-size:13px;color:${bandText};margin-top:10px;">${escapeHtml(when)}</div>
          </td>
        </tr>
        <tr>
          <td bgcolor="${PAPER}" style="background:${PAPER};padding:10px 26px 28px;border:2px solid ${INK};border-top:0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}
            </table>
            <div style="padding-top:20px;">
              <a href="${escapeHtml(replyHref)}" style="display:inline-block;background:${CYAN};color:${INK};font-family:${DISPLAY};font-size:20px;letter-spacing:1px;text-transform:uppercase;text-decoration:none;padding:12px 22px;border:2px solid ${INK};box-shadow:4px 4px 0 ${INK};">Yanıtla</a>
            </div>
          </td>
        </tr>
        <tr>
          <td style="padding:18px 4px 0;font-family:${BODY};font-size:12px;line-height:1.5;color:${PAPER};opacity:.7;">
            Bu e-posta sitedeki başvuru formundan otomatik gönderildi. Bu iletiyi yanıtlarsan yanıt başvuru sahibine gider.
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  const text = [
    title.toUpperCase(),
    when,
    "",
    ...sections.flatMap((s) => [
      ...(s.title ? ["", s.title.toLocaleUpperCase("tr")] : []),
      ...s.fields.map((f) => `${f.label}: ${f.value}`),
    ]),
    "",
    "Bu iletiyi yanıtlarsan yanıt başvuru sahibine gider.",
  ].join("\n");

  return { html, text };
}
