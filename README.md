# Mini Madhav Khanal — Campaign Portfolio

Next.js 16 · React 19 · Tailwind CSS 4

## Run
```bash
cp .env.example .env.local   # fill in SMTP_PASS (Gmail App Password)
npm install
npm run dev                  # http://localhost:3000
```

## Languages
- English: `/` · Nepali (नेपाली): `/ne` — toggle in the header and footer.
- Forms send the visitor's language; error messages and the supporter welcome email follow it.

## Edit content
- **English text** (vision, plans, bio, stats, issue categories): `src/content/en.ts`
- **Nepali text**: `src/content/ne.ts` — must keep the same fields as `en.ts` (TypeScript will flag anything missing)
- **Fallback Facebook activities** (both languages): `src/content/activities.ts`
- **Photo**: `public/images/minim.jpg`

## Forms → email (minim.khanal@gmail.com)
| Form | Endpoint | What happens |
|---|---|---|
| Report an Issue | `/api/report` | Emails the issue with a reference number |
| Join the Movement | `/api/subscribe` | Notifies the inbox and sends the supporter a welcome email |
| Contact | `/api/contact` | Emails the message (Reply goes to the sender) |

All forms have a honeypot field and a per-IP rate limit.

## Facebook activities
Facebook doesn't let websites read posts from a personal profile. To pull posts automatically,
create a Facebook **Page**, then set `FACEBOOK_PAGE_ID` and a long-lived Page `FACEBOOK_ACCESS_TOKEN`.
Posts refresh every 30 minutes. Without them, the site shows `src/content/activities.ts`.

## Deploy
Push to GitHub → import in Vercel → add the env vars from `.env.example`.
