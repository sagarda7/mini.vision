import { ArrowUpRight, CalendarDays } from "lucide-react";
import { getActivities } from "@/lib/facebook";
import type { Content } from "@/content";
import { FacebookIcon } from "./Icon";

export async function Activities({ t }: { t: Content }) {
  const { profile, activities: c } = t;
  const { items } = await getActivities(t.lang === "ne" ? "ne" : "en", 6);
  const fmt = new Intl.DateTimeFormat(c.dateLocale, { day: "numeric", month: "short", year: "numeric" });

  return (
    <section id="activities" className="py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">{c.eyebrow}</p>
            <h2 className="h2 mt-4">{c.title}</h2>
            <p className="mt-4 text-lg text-slate-600">{c.text}</p>
          </div>
          <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="btn bg-[#1877f2] text-white hover:bg-[#166fe0]">
            <FacebookIcon className="h-4 w-4" /> {c.follow}
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <a
              key={a.id}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-ink/10"
            >
              {a.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.image} alt="" loading="lazy" className="aspect-video w-full object-cover" />
              ) : (
                <div className="flex aspect-[16/6] items-end bg-gradient-to-br from-ink via-navy to-brand p-5">
                  <FacebookIcon className="h-7 w-7 text-white/25" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <CalendarDays className="h-3.5 w-3.5" /> {fmt.format(new Date(a.date))}
                </p>
                <p className="mt-3 line-clamp-5 flex-1 leading-relaxed text-slate-700">{a.message}</p>
                <p className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  {c.view} <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
