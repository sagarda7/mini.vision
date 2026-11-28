"use client";
import { LoaderCircle, Mail, Megaphone, Send } from "lucide-react";
import { issueCategories, profile } from "@/content/site";
import { useFormSubmit } from "./useForm";
import { FormError, FormSuccess } from "./FormStatus";
import { Honeypot } from "./Honeypot";

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Problem in my area")}&body=${encodeURIComponent(
  "Category:\nLocation / Ward:\n\nDescribe the problem:\n\n\nMy name & phone:\n"
)}`;

export function ReportIssue() {
  const { status, onSubmit, reset } = useFormSubmit("/api/report");

  return (
    <section id="report" className="bg-white py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow">Report an Issue</p>
          <h2 className="h2 mt-4">Tell me what's broken. I'll follow up.</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            A broken road, a water shortage, a bribe demanded at an office — report it here. It goes straight to my
            inbox, and you'll get a reference number to track it.
          </p>
          <ul className="mt-8 space-y-4 text-slate-700">
            {[
              "Goes directly to Minim, not a call centre",
              "Every report gets a reference number",
              "You can stay anonymous to the public",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-saffron/15 text-saffron-dark">
                  <Megaphone className="h-4 w-4" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-5">
            <p className="text-sm text-slate-600">Prefer email? Write directly:</p>
            <a href={mailto} className="mt-2 inline-flex items-center gap-2 font-display text-lg font-bold text-brand hover:underline">
              <Mail className="h-5 w-5" /> {profile.email}
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/70 bg-paper p-6 shadow-xl shadow-ink/5 sm:p-10">
          {status.state === "success" ? (
            <FormSuccess
              title="Report received"
              text={`Thank you. Your reference number is ${status.ref}. We'll be in touch soon.`}
              onReset={reset}
            />
          ) : (
            <form onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
              <Honeypot />
              <div>
                <label htmlFor="r-category" className="label">Category *</label>
                <select id="r-category" name="category" required defaultValue="" className="field">
                  <option value="" disabled>Select a category</option>
                  {issueCategories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="r-location" className="label">Location / Ward *</label>
                <input id="r-location" name="location" required placeholder="e.g. Bharatpur-10, Shivanagar" className="field" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="r-details" className="label">Describe the problem *</label>
                <textarea id="r-details" name="details" required minLength={15} rows={5} placeholder="What's happening, since when, and who is affected?" className="field resize-y" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="r-name" className="label">Your name <span className="font-normal text-slate-400">(optional)</span></label>
                <input id="r-name" name="name" autoComplete="name" className="field" />
              </div>
              <div>
                <label htmlFor="r-email" className="label">Email</label>
                <input id="r-email" name="email" type="email" autoComplete="email" className="field" />
              </div>
              <div>
                <label htmlFor="r-phone" className="label">Phone</label>
                <input id="r-phone" name="phone" type="tel" autoComplete="tel" placeholder="98XXXXXXXX" className="field" />
              </div>
              <p className="-mt-2 text-xs text-slate-500 sm:col-span-2">Leave an email or phone number so we can follow up.</p>
              <div className="sm:col-span-2"><FormError status={status} /></div>
              <button type="submit" disabled={status.state === "loading"} className="btn-dark sm:col-span-2">
                {status.state === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                Submit report
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
