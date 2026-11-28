"use client";
import { LoaderCircle, Mail, MapPin, Send } from "lucide-react";
import { profile } from "@/content/site";
import { useFormSubmit } from "./useForm";
import { FormError, FormSuccess } from "./FormStatus";
import { Honeypot } from "./Honeypot";
import { FacebookIcon } from "./Icon";

export function Contact() {
  const { status, onSubmit, reset } = useFormSubmit("/api/contact");

  const channels = [
    { icon: <Mail className="h-5 w-5" />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <FacebookIcon className="h-5 w-5" />, label: "Facebook", value: "facebook.com/mkhanal2", href: profile.facebook },
    { icon: <MapPin className="h-5 w-5" />, label: "Based in", value: `${profile.city}, ${profile.district}, Nepal` },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="h2 mt-4">Let's talk.</h2>
          <p className="mt-5 text-lg text-slate-600">
            Want to volunteer, invite me to an event, or share an idea for Chitwan? Send a message. I read every one.
          </p>
          <ul className="mt-10 space-y-4">
            {channels.map((c) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-saffron">{c.icon}</span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">{c.label}</span>
                    <span className="block font-semibold text-ink">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-white">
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
            <FormSuccess title="Message sent" text="Thank you for reaching out. I'll get back to you as soon as I can." onReset={reset} />
          ) : (
            <form onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
              <Honeypot />
              <div>
                <label htmlFor="c-name" className="label">Full name *</label>
                <input id="c-name" name="name" required autoComplete="name" className="field" />
              </div>
              <div>
                <label htmlFor="c-email" className="label">Email *</label>
                <input id="c-email" name="email" type="email" required autoComplete="email" className="field" />
              </div>
              <div>
                <label htmlFor="c-phone" className="label">Phone</label>
                <input id="c-phone" name="phone" type="tel" autoComplete="tel" className="field" />
              </div>
              <div>
                <label htmlFor="c-subject" className="label">Subject</label>
                <select id="c-subject" name="subject" className="field" defaultValue="General enquiry">
                  <option>General enquiry</option>
                  <option>I want to volunteer</option>
                  <option>Event invitation</option>
                  <option>Media / Press</option>
                  <option>Idea or suggestion</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className="label">Message *</label>
                <textarea id="c-message" name="message" required minLength={10} rows={6} className="field resize-y" />
              </div>
              <div className="sm:col-span-2"><FormError status={status} /></div>
              <button type="submit" disabled={status.state === "loading"} className="btn-dark sm:col-span-2">
                {status.state === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
