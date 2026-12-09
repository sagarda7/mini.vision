"use client";
import { LoaderCircle, Mail, Megaphone, Send } from "lucide-react";
import type { Content } from "@/content";
import { useFormSubmit } from "./useForm";
import { FormError, FormSuccess } from "./FormStatus";
import { Honeypot } from "./Honeypot";

type Props = Pick<Content, "report" | "profile" | "ui" | "lang">;

export function ReportIssue({ report: r, profile, ui, lang }: Props) {
  const { status, onSubmit, reset } = useFormSubmit("/api/report");
  const f = r.fields;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(r.mailSubject)}&body=${encodeURIComponent(r.mailBody)}`;

  return (
    <section id="report" className="bg-white py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow">{r.eyebrow}</p>
          <h2 className="h2 mt-4">{r.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">{r.text}</p>
          <ul className="mt-8 space-y-4 text-slate-700">
            {r.bullets.map((b) => (
              <li key={b} className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-dark">
                  <Megaphone className="h-4 w-4" />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-5">
            <p className="text-sm text-slate-600">{r.preferEmail}</p>
            <a href={mailto} className="mt-2 inline-flex items-center gap-2 break-all font-display text-lg font-bold text-brand hover:underline">
              <Mail className="h-5 w-5 shrink-0" /> {profile.email}
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/70 bg-paper p-6 shadow-xl shadow-ink/5 sm:p-10">
          {status.state === "success" ? (
            <FormSuccess
              title={r.successTitle}
              text={r.successText.replace("{ref}", status.ref ?? "")}
              again={ui.sendAnother}
              onReset={reset}
            />
          ) : (
            <form onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
              <Honeypot lang={lang} />
              <div>
                <label htmlFor="r-category" className="label">{f.category}</label>
                <select id="r-category" name="category" required defaultValue="" className="field">
                  <option value="" disabled>{f.selectCategory}</option>
                  {r.categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="r-location" className="label">{f.location}</label>
                <input id="r-location" name="location" required placeholder={f.locationPh} className="field" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="r-details" className="label">{f.details}</label>
                <textarea id="r-details" name="details" required minLength={15} rows={5} placeholder={f.detailsPh} className="field resize-y" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="r-name" className="label">{f.name} <span className="font-normal text-slate-400">{ui.optional}</span></label>
                <input id="r-name" name="name" autoComplete="name" className="field" />
              </div>
              <div>
                <label htmlFor="r-email" className="label">{f.email}</label>
                <input id="r-email" name="email" type="email" autoComplete="email" className="field" />
              </div>
              <div>
                <label htmlFor="r-phone" className="label">{f.phone}</label>
                <input id="r-phone" name="phone" type="tel" autoComplete="tel" placeholder="98XXXXXXXX" className="field" />
              </div>
              <p className="-mt-2 text-xs text-slate-500 sm:col-span-2">{f.contactHint}</p>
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
