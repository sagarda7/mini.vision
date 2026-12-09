"use client";
import { ArrowRight, LoaderCircle } from "lucide-react";
import type { Content } from "@/content";
import { useFormSubmit } from "./useForm";
import { FormError, FormSuccess } from "./FormStatus";
import { Honeypot } from "./Honeypot";

type Props = Pick<Content, "join" | "ui" | "lang">;

export function Join({ join: j, ui, lang }: Props) {
  const { status, onSubmit, reset } = useFormSubmit("/api/subscribe");

  return (
    <section id="join" className="relative overflow-hidden bg-brand py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{ backgroundImage: "radial-gradient(#0a1f44 1.5px, transparent 1.5px)", backgroundSize: "22px 22px" }}
      />
      <div className="container-x relative">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-ink p-8 text-white shadow-2xl sm:p-12 lg:p-14">
          {status.state === "success" ? (
            <FormSuccess dark title={j.successTitle} text={j.successText} again={ui.sendAnother} onReset={reset} />
          ) : (
            <>
              <p className="eyebrow !text-accent">{j.eyebrow}</p>
              <h2 className="h2 mt-4 !text-white">{j.title}</h2>
              <p className="mt-4 max-w-2xl text-lg text-white/70">{j.text}</p>
              <form onSubmit={onSubmit} className="relative mt-8 grid gap-3 sm:grid-cols-[1fr_1.3fr_auto]">
                <Honeypot lang={lang} />
                <label className="sr-only" htmlFor="j-name">{j.nameLabel}</label>
                <input id="j-name" name="name" placeholder={j.namePh} autoComplete="name" className="field !border-white/10 !bg-white/10 !text-white placeholder:!text-white/50" />
                <label className="sr-only" htmlFor="j-email">{j.emailLabel}</label>
                <input id="j-email" name="email" type="email" required placeholder={j.emailPh} autoComplete="email" className="field !border-white/10 !bg-white/10 !text-white placeholder:!text-white/50" />
                <button type="submit" disabled={status.state === "loading"} className="btn-primary">
                  {status.state === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                  {j.submit} <ArrowRight className="h-4 w-4" />
                </button>
              </form>
              <div className="mt-4"><FormError status={status} /></div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
