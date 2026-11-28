import { emailTable, inbox, sendMail } from "@/lib/mail";
import { isEmail, json, rateLimited, str } from "@/lib/validate";

export async function POST(req: Request) {
  if (rateLimited(req, "subscribe")) return json({ error: "Too many attempts. Please try again later." }, 429);
  const data = await req.json().catch(() => ({}));
  if (str(data.company)) return json({ ok: true }); // honeypot

  const email = str(data.email, 254).toLowerCase();
  const name = str(data.name, 120);
  if (!isEmail(email)) return json({ error: "Please enter a valid email address." }, 400);

  try {
    // 1) Notify the campaign inbox so the supporter can be added to the mailing list.
    const notice = emailTable("New supporter joined the newsletter", [
      ["Name", name || "—"],
      ["Email", email],
      ["Joined", new Date().toISOString()],
    ]);
    await sendMail({ to: inbox(), replyTo: email, subject: `[Supporter] ${name || email}`, ...notice });

    // 2) Welcome email to the supporter.
    await sendMail({
      to: email,
      subject: "Welcome to the movement — Minim Khanal",
      text: `Namaste${name ? " " + name : ""},\n\nThank you for joining. You'll receive campaign updates, event invitations and progress reports on our commitments.\n\nHave a problem in your area? Reply to this email and tell me about it.\n\nMinim Khanal\nDistrict Chairman, Rastriya Swotantra Party, Chitwan`,
      html: `<div style="font-family:system-ui,sans-serif;max-width:560px;color:#0f172a">
<h2 style="color:#0b2a5b">Namaste${name ? " " + name.replace(/[<>&"]/g, "") : ""},</h2>
<p>Thank you for joining. You'll receive campaign updates, event invitations and progress reports on our commitments.</p>
<p>Have a problem in your area? Just reply to this email and tell me about it.</p>
<p style="margin-top:24px"><strong>Minim Khanal</strong><br/>District Chairman, Rastriya Swotantra Party, Chitwan</p></div>`,
      replyTo: inbox(),
    });
    return json({ ok: true });
  } catch (err) {
    console.error("[subscribe]", err);
    return json({ error: "Subscription failed. Please try again shortly." }, 500);
  }
}
