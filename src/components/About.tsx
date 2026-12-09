import { BookOpen, Building2 } from "lucide-react";
import type { Content } from "@/content";

export function About({ t }: { t: Content }) {
  const { about, experience, education } = t;
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 className="h2 mt-4">{about.title}</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <blockquote className="mt-8 rounded-2xl border-l-4 border-accent bg-paper p-6 font-display text-xl font-semibold text-ink">
            {about.quote}
          </blockquote>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Building2 className="h-5 w-5 text-brand" /> {about.experienceLabel}
            </h3>
            <ol className="relative mt-6 space-y-2 border-l-2 border-slate-100 pl-6">
              {experience.map((e) => (
                <li key={e.org + e.role} className="relative rounded-2xl p-4 transition hover:bg-paper">
                  <span className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-4 border-white bg-brand shadow" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">{e.period}</p>
                  <p className="mt-1 font-display text-lg font-bold text-ink">{e.role}</p>
                  <p className="text-slate-600">{e.org}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <BookOpen className="h-5 w-5 text-brand" /> {about.educationLabel}
            </h3>
            <ul className="mt-6 grid gap-4">
              {education.map((ed) => (
                <li key={ed.school} className="rounded-2xl border border-slate-100 bg-paper p-5">
                  <p className="font-display font-bold text-ink">{ed.school}</p>
                  <p className="mt-1 text-sm text-slate-600">{ed.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
