import { CheckCircle2 } from "lucide-react";
import { plans } from "@/content/site";

export function Plans() {
  return (
    <section id="plans" className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow !text-saffron">The Plan</p>
            <h2 className="h2 mt-4 !text-white">A five-year roadmap with deadlines you can check.</h2>
          </div>
          <p className="max-w-md text-white/70">
            Every milestone will be tracked publicly. Hold me to it — that's the point of alternative politics.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((p, i) => (
            <li key={p.phase} className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-saffron font-display font-extrabold text-ink">
                  {i + 1}
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-saffron">{p.phase}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{p.title}</h3>
              <ul className="mt-5 space-y-3">
                {p.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/75">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
