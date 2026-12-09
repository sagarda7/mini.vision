import { emailTable, inbox, sendMail } from "@/lib/mail";
import { msg } from "@/lib/messages";
import { isEmail, json, rateLimited, str } from "@/lib/validate";

export async function POST(req: Request) {
  const data = await req.json().catch(() => ({}));
  const m = msg(data.lang);
  if (rateLimited(req, "report")) return json({ error: m.tooMany }, 429);
  if (str(data.company)) return json({ ok: true }); // honeypot

  const name = str(data.name, 120);
  const email = str(data.email, 254);
  const phone = str(data.phone, 40);
  const category = str(data.category, 60);
  const location = str(data.location, 200);
  const details = str(data.details, 5000);

  if (!category || !location || details.length < 15) return json({ error: m.reportInvalid }, 400);
  if (email && !isEmail(email)) return json({ error: m.reportEmailBad }, 400);
  if (!email && !phone) return json({ error: m.reportNoContact }, 400);

  try {
    const ref = `ISS-${Date.now().toString(36).toUpperCase()}`;
    const { html, text } = emailTable(`Issue report ${ref}: ${category}`, [
      ["Reference", ref],
      ["Category", category],
      ["Location / Ward", location],
      ["Details", details],
      ["Reported by", name || "Anonymous"],
      ["Email", email || "—"],
      ["Phone", phone || "—"],
      ["Language", data.lang === "ne" ? "Nepali" : "English"],
    ]);
    await sendMail({ to: inbox(), replyTo: email || undefined, subject: `[Issue ${ref}] ${category} — ${location}`, html, text });
    return json({ ok: true, ref });
  } catch (err) {
    console.error("[report]", err);
    return json({ error: m.reportFailed }, 500);
  }
}
