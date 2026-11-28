import { BookOpen, Building2 } from "lucide-react";
import { education, experience, profile } from "@/content/site";

export function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">About {profile.name.split(" ")[0]}</p>
          <h2 className="h2 mt-4">From building global networks to building a better home.</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
            <p>
              Raised in Nepal and trained as an engineer at Kathmandu Engineering College and the South Dakota School of
              Mines and Technology, I've spent more than a decade at the frontier of mobile technology — from Huawei and
              Samsung to Verizon and T-Mobile.
            </p>
            <p>
              I founded Smart Home and Industrial Automation Solutions to bring that expertise home and create skilled
              jobs in Nepal. Through JCI Geetanagar I work with young leaders on community service every week.
            </p>
            <p>
              I joined the {profile.party} because Nepal doesn't lack talent or resources — it lacks honest, competent
              governance. I believe engineers, teachers and entrepreneurs must step into politics, not stand outside
              complaining about it.
            </p>
          </div>
          <blockquote className="mt-8 rounded-2xl border-l-4 border-saffron bg-paper p-6 font-display text-xl font-semibold text-ink">
            "Politics should be a public service with measurable results — not a career."
          </blockquote>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Building2 className="h-5 w-5 text-brand" /> Experience
            </h3>
            <ol className="relative mt-6 space-y-2 border-l-2 border-slate-100 pl-6">
              {experience.map((e) => (
                <li key={e.org + e.role} className="relative rounded-2xl p-4 transition hover:bg-paper">
                  <span className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-4 border-white bg-brand shadow" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-saffron-dark">{e.period}</p>
                  <p className="mt-1 font-display text-lg font-bold text-ink">{e.role}</p>
                  <p className="text-slate-600">{e.org}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <BookOpen className="h-5 w-5 text-brand" /> Education
            </h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-1">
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
