"use client";
import { LoaderCircle, Mail, MapPin, Send } from "lucide-react";
import type { Content } from "@/content";
import { useFormSubmit } from "./useForm";
import { FormError, FormSuccess } from "./FormStatus";
import { Honeypot } from "./Honeypot";
import { FacebookIcon } from "./Icon";

type Props = Pick<Content, "contact" | "profile" | "ui" | "lang">;

export function Contact({ contact: c, profile, ui, lang }: Props) {
  const { status, onSubmit, reset } = useFormSubmit("/api/contact");
  const f = c.fields;

  const channels = [
    { icon: <Mail className="h-5 w-5" />, label: c.emailLabel, value: profile.email, href: `mailto:${profile.email}` },
    { icon: <FacebookIcon className="h-5 w-5" />, label: c.facebookLabel, value: profile.facebookLabel, href: profile.facebook },
    { icon: <MapPin className="h-5 w-5" />, label: c.basedLabel, value: `${profile.city}, ${profile.district}, ${profile.country}` },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 className="h2 mt-4">{c.title}</h2>
          <p className="mt-5 text-lg text-slate-600">{c.text}</p>
          <ul className="mt-10 space-y-4">
            {channels.map((ch) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-light text-brand">{ch.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">{ch.label}</span>
                    <span className="block break-all font-semibold text-ink">{ch.value}</span>
                  </span>
                </>
              );
              return (
                <li key={ch.label}>
                  {ch.href ? (
                    <a href={ch.href} target={ch.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-white">
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-2">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-xl shadow-ink/5 sm:p-10">
          {status.state === "success" ? (
            <FormSuccess title={c.successTitle} text={c.successText} again={ui.sendAnother} onReset={reset} />
          ) : (
            <form onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
              <Honeypot lang={lang} />
              <div>
                <label htmlFor="c-name" className="label">{f.name}</label>
                <input id="c-name" name="name" required autoComplete="name" className="field" />
              </div>
              <div>
                <label htmlFor="c-email" className="label">{f.email}</label>
                <input id="c-email" name="email" type="email" required autoComplete="email" className="field" />
              </div>
              <div>
                <label htmlFor="c-phone" className="label">{f.phone}</label>
                <input id="c-phone" name="phone" type="tel" autoComplete="tel" className="field" />
              </div>
              <div>
                <label htmlFor="c-subject" className="label">{f.subject}</label>
                <select id="c-subject" name="subject" className="field" defaultValue={c.subjects[0]}>
                  {c.subjects.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className="label">{f.message}</label>
                <textarea id="c-message" name="message" required minLength={10} rows={6} className="field resize-y" />
              </div>
              <div className="sm:col-span-2"><FormError status={status} /></div>
              <button type="submit" disabled={status.state === "loading"} className="btn-dark sm:col-span-2">
                {status.state === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {f.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
