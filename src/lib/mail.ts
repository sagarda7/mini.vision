import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP is not configured. Copy .env.example to .env.local and fill it in.");
  }
  const port = Number(SMTP_PORT ?? 465);
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export const inbox = () => process.env.CONTACT_TO || "minim.khanal@gmail.com";

export async function sendMail(opts: {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}) {
  await getTransporter().sendMail({
    from: `"Minim Khanal Website" <${process.env.SMTP_USER}>`,
    ...opts,
  });
}

export function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Builds a simple, readable HTML email from label/value rows. */
export function emailTable(title: string, rows: [string, string][]) {
  const body = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#64748b;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td>` +
        `<td style="padding:8px 12px;color:#0f172a;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
    )
    .join("");
  const html = `<div style="font-family:system-ui,sans-serif;max-width:640px">
<h2 style="color:#0b2a5b;margin:0 0 12px">${escapeHtml(title)}</h2>
<table style="border-collapse:collapse;width:100%;border:1px solid #e2e8f0">${body}</table>
<p style="color:#94a3b8;font-size:12px;margin-top:16px">Sent from the website form.</p></div>`;
  const text = `${title}\n\n` + rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  return { html, text };
}
