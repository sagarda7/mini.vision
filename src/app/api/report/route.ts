import { emailTable, inbox, sendMail } from "@/lib/mail";
import { isEmail, json, rateLimited, str } from "@/lib/validate";

export async function POST(req: Request) {
  if (rateLimited(req, "report")) return json({ error: "Too many reports. Please try again later." }, 429);
  const data = await req.json().catch(() => ({}));
  if (str(data.company)) return json({ ok: true }); // honeypot

  const name = str(data.name, 120);
  const email = str(data.email, 254);
  const phone = str(data.phone, 40);
  const category = str(data.category, 60);
  const location = str(data.location, 200);
  const details = str(data.details, 5000);

  if (!category || !location || details.length < 15) {
    return json({ error: "Please choose a category, enter the location and describe the problem (15+ characters)." }, 400);
  }
  if (email && !isEmail(email)) return json({ error: "That email address doesn't look right." }, 400);
  if (!email && !phone) return json({ error: "Please leave an email or phone number so we can follow up." }, 400);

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
    ]);
    await sendMail({
      to: inbox(),
      replyTo: email || undefined,
      subject: `[Issue ${ref}] ${category} — ${location}`,
      html,
      text,
    });
    return json({ ok: true, ref });
  } catch (err) {
    console.error("[report]", err);
    return json({ error: "We couldn't submit your report. Please email minim.khanal@gmail.com directly." }, 500);
  }
}
