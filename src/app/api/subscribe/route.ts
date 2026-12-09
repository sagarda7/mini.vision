import { emailTable, escapeHtml, inbox, sendMail } from "@/lib/mail";
import { msg } from "@/lib/messages";
import { isEmail, json, rateLimited, str } from "@/lib/validate";

const welcome = {
  en: {
    subject: "Welcome to the movement — Mini Madhav Khanal",
    greeting: "Namaste",
    body: [
      "Thank you for joining. You'll receive campaign updates, event invitations and progress reports on our commitments.",
      "Have a problem in your area? Just reply to this email and tell me about it.",
    ],
    sign: ["Mini Madhav Khanal", "District Chairman, Rastriya Swotantra Party, Chitwan"],
  },
  ne: {
    subject: "अभियानमा स्वागत छ — मिनी माधव खनाल",
    greeting: "नमस्ते",
    body: [
      "अभियानमा जोडिनुभएकोमा धन्यवाद। तपाईंले अभियानका अपडेट, कार्यक्रमका निम्तो र हाम्रा प्रतिबद्धताको प्रगति विवरण पाउनुहुनेछ।",
      "तपाईंको क्षेत्रमा कुनै समस्या छ? यही इमेलमा जवाफ दिएर मलाई भन्नुहोस्।",
    ],
    sign: ["मिनी माधव खनाल", "जिल्ला सभापति, राष्ट्रिय स्वतन्त्र पार्टी, चितवन"],
  },
};

export async function POST(req: Request) {
  const data = await req.json().catch(() => ({}));
  const m = msg(data.lang);
  if (rateLimited(req, "subscribe")) return json({ error: m.tooMany }, 429);
  if (str(data.company)) return json({ ok: true }); // honeypot

  const email = str(data.email, 254).toLowerCase();
  const name = str(data.name, 120);
  if (!isEmail(email)) return json({ error: m.emailInvalid }, 400);

  const w = data.lang === "ne" ? welcome.ne : welcome.en;

  try {
    // 1) Notify the campaign inbox so the supporter can be added to the mailing list.
    const notice = emailTable("New supporter joined the newsletter", [
      ["Name", name || "—"],
      ["Email", email],
      ["Language", data.lang === "ne" ? "Nepali" : "English"],
      ["Joined", new Date().toISOString()],
    ]);
    await sendMail({ to: inbox(), replyTo: email, subject: `[Supporter] ${name || email}`, ...notice });

    // 2) Welcome email to the supporter, in the language they used.
    const hello = `${w.greeting}${name ? " " + name : ""},`;
    await sendMail({
      to: email,
      subject: w.subject,
      text: `${hello}\n\n${w.body.join("\n\n")}\n\n${w.sign.join("\n")}`,
      html: `<div style="font-family:system-ui,sans-serif;max-width:560px;color:#0f172a">
<h2 style="color:#0b2a5b">${escapeHtml(hello)}</h2>
${w.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
<p style="margin-top:24px"><strong>${w.sign[0]}</strong><br/>${w.sign[1]}</p></div>`,
      replyTo: inbox(),
    });
    return json({ ok: true });
  } catch (err) {
    console.error("[subscribe]", err);
    return json({ error: m.subscribeFailed }, 500);
  }
}
