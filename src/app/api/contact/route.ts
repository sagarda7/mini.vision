import { emailTable, inbox, sendMail } from "@/lib/mail";
import { msg } from "@/lib/messages";
import { isEmail, json, rateLimited, str } from "@/lib/validate";

export async function POST(req: Request) {
  const data = await req.json().catch(() => ({}));
  const m = msg(data.lang);
  if (rateLimited(req, "contact")) return json({ error: m.tooMany }, 429);
  if (str(data.company)) return json({ ok: true }); // honeypot: bots fill this hidden field

  const name = str(data.name, 120);
  const email = str(data.email, 254);
  const phone = str(data.phone, 40);
  const subject = str(data.subject, 200);
  const message = str(data.message, 5000);

  if (!name || !isEmail(email) || message.length < 10) return json({ error: m.contactInvalid }, 400);

  try {
    const { html, text } = emailTable(`New message: ${subject || "Website contact"}`, [
      ["Name", name],
      ["Email", email],
      ["Phone", phone || "—"],
      ["Subject", subject || "—"],
      ["Language", data.lang === "ne" ? "Nepali" : "English"],
      ["Message", message],
    ]);
    await sendMail({ to: inbox(), replyTo: email, subject: `[Website] ${subject || `Message from ${name}`}`, html, text });
    return json({ ok: true });
  } catch (err) {
    console.error("[contact]", err);
    return json({ error: m.contactFailed }, 500);
  }
}
