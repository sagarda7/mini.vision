import { Target } from "lucide-react";
import type { Content } from "@/content";
import { Icon } from "./Icon";

export function Vision({ t }: { t: Content }) {
  const { visionIntro, visions } = t;
  return (
    <section id="vision" className="py-20 lg:py-28">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow">{visionIntro.eyebrow}</p>
          <h2 className="h2 mt-4">{visionIntro.title}</h2>
          <p className="mt-5 text-lg text-slate-600">{visionIntro.text}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visions.map((v, idx) => (
            <article
              key={v.title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-7 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-ink/10"
            >
              <span className="absolute right-6 top-5 font-display text-6xl font-extrabold text-slate-100 transition group-hover:text-brand-light">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="relative mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white">
                <Icon name={v.icon} className="h-7 w-7" />
              </div>
              <h3 className="relative font-display text-xl font-bold text-ink">{v.title}</h3>
              <p className="relative mt-3 flex-1 leading-relaxed text-slate-600">{v.text}</p>
              <p className="relative mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm font-semibold text-ink">
                <Target className="h-4 w-4 text-accent-dark" /> {v.target}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
