"use client";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { useFormSubmit } from "./useForm";
import { FormError, FormSuccess } from "./FormStatus";
import { Honeypot } from "./Honeypot";

export function Join() {
  const { status, onSubmit, reset } = useFormSubmit("/api/subscribe");

  return (
    <section id="join" className="relative overflow-hidden bg-saffron py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{ backgroundImage: "radial-gradient(#0a1f44 1.5px, transparent 1.5px)", backgroundSize: "22px 22px" }}
      />
      <div className="container-x relative">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-ink p-8 text-white shadow-2xl sm:p-12 lg:p-14">
          {status.state === "success" ? (
            <FormSuccess dark title="You're in!" text="Check your inbox for a welcome email. Thank you for standing for change." onReset={reset} />
          ) : (
            <>
              <p className="eyebrow !text-saffron">Join the Movement</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Change needs people, not just promises.
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-white/70">
                Get campaign updates, event invitations and honest progress reports, straight to your inbox. No spam, ever.
              </p>
              <form onSubmit={onSubmit} className="relative mt-8 grid gap-3 sm:grid-cols-[1fr_1.3fr_auto]">
                <Honeypot />
                <label className="sr-only" htmlFor="j-name">Name</label>
                <input id="j-name" name="name" placeholder="Your name" autoComplete="name" className="field !border-white/10 !bg-white/10 !text-white placeholder:!text-white/50" />
                <label className="sr-only" htmlFor="j-email">Email</label>
                <input id="j-email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" className="field !border-white/10 !bg-white/10 !text-white placeholder:!text-white/50" />
                <button type="submit" disabled={status.state === "loading"} className="btn-primary">
                  {status.state === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
                  Join now <ArrowRight className="h-4 w-4" />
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
