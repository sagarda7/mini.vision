import { emailTable, inbox, sendMail } from "@/lib/mail";
import { isEmail, json, rateLimited, str } from "@/lib/validate";

export async function POST(req: Request) {
  if (rateLimited(req, "contact")) return json({ error: "Too many messages. Please try again later." }, 429);
  const data = await req.json().catch(() => ({}));
  if (str(data.company)) return json({ ok: true }); // honeypot: bots fill this hidden field

  const name = str(data.name, 120);
  const email = str(data.email, 254);
  const phone = str(data.phone, 40);
  const subject = str(data.subject, 200);
  const message = str(data.message, 5000);

  if (!name || !isEmail(email) || message.length < 10) {
    return json({ error: "Please enter your name, a valid email and a message of at least 10 characters." }, 400);
  }

  try {
    const { html, text } = emailTable(`New message: ${subject || "Website contact"}`, [
      ["Name", name],
      ["Email", email],
      ["Phone", phone || "—"],
      ["Subject", subject || "—"],
      ["Message", message],
    ]);
    await sendMail({ to: inbox(), replyTo: email, subject: `[Website] ${subject || `Message from ${name}`}`, html, text });
    return json({ ok: true });
  } catch (err) {
    console.error("[contact]", err);
    return json({ error: "We couldn't send your message right now. Please email minim.khanal@gmail.com directly." }, 500);
  }
}
