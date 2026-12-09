import { Mail } from "lucide-react";
import type { Content } from "@/content";
import { FacebookIcon } from "./Icon";

export function Footer({ t }: { t: Content }) {
  const { profile, nav, ui } = t;
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold text-white">{profile.name}</p>
          <p className="mt-1 text-sm">{profile.role}, {profile.party} · {profile.district}</p>
          <p className="mt-4 max-w-sm text-sm">{profile.tagline}</p>
          <p className="mt-2 font-semibold text-accent">{profile.motto}</p>
        </div>
        <nav aria-label={ui.explore}>
          <p className="text-xs font-bold uppercase tracking-widest text-white">{ui.explore}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-accent">{l.label}</a></li>
            ))}
            <li>
              <a href={t.switchLang.href} hrefLang={t.switchLang.hrefLang} className="font-semibold text-white hover:text-accent">
                {t.switchLang.label}
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-white">{ui.connect}</p>
          <div className="mt-4 flex gap-3">
            <a href={profile.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-accent hover:text-ink">
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-accent hover:text-ink">
              <Mail className="h-5 w-5" />
            </a>
          </div>
          <a href="#join" className="btn-primary mt-6 !py-2.5">{ui.join}</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. {ui.rights}</p>
          <p>{profile.city}, {profile.district}, {profile.country}</p>
        </div>
      </div>
    </footer>
  );
}
