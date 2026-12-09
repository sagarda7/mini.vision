import Image from "next/image";
import { ArrowRight, MapPin, Megaphone } from "lucide-react";
import type { Content } from "@/content";

export function Hero({ t }: { t: Content }) {
  const { profile, ui, stats } = t;
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-br from-white via-white to-brand-light text-ink">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-accent/25 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "linear-gradient(#1e88e5 1px,transparent 1px),linear-gradient(90deg,#1e88e5 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="container-x relative grid items-center gap-12 pb-16 pt-28 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-36">
        <div className="animate-rise">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
            {profile.role}, {profile.party}
            <span className="text-slate-300">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {profile.city}, {profile.district}
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand sm:text-5xl lg:text-6xl xl:text-7xl">
            {profile.headlineLead} <span className="text-ink">{profile.headlineHighlight}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700">{profile.heroIntro}</p>
          <p className="mt-5 text-sm font-medium text-slate-500">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#vision" className="btn-primary">
              {ui.readVision} <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#report" className="btn-outline">
              <Megaphone className="h-4 w-4" /> {ui.reportProblem}
            </a>
          </div>
        </div>

        <div className="animate-rise relative mx-auto w-full max-w-md [animation-delay:150ms] lg:max-w-none">
          <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-gradient-to-br from-brand to-accent opacity-90" />
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-brand/20">
            <Image
              src={profile.photo}
              alt={ui.portraitAlt}
              width={1273}
              height={1273}
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-6 pt-20 text-white">
              <p className="font-display text-2xl font-bold">{profile.name}</p>
              <p className="text-sm text-white/70">{profile.nameAlt}</p>
            </div>
          </div>
          <div className="absolute -left-4 top-8 hidden rounded-2xl bg-white px-4 py-3 text-ink shadow-xl shadow-brand/10 sm:block">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{ui.mottoLabel}</p>
            <p className="font-display font-bold">{profile.motto}</p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-brand/10 bg-white/80">
        <dl className="container-x grid grid-cols-2 divide-brand/10 py-8 md:grid-cols-4 md:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-4 py-3 text-center">
              <dt className="mt-1 text-xs uppercase tracking-wider text-slate-500">{s.label}</dt>
              <dd className="font-display text-3xl font-extrabold text-brand sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
