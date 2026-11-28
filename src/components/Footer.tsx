import { Mail } from "lucide-react";
import { navLinks, profile } from "@/content/site";
import { FacebookIcon } from "./Icon";

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold text-white">{profile.name}</p>
          <p className="mt-1 text-sm">{profile.role}, {profile.party} · {profile.district}</p>
          <p className="mt-4 max-w-sm text-sm">{profile.tagline}</p>
          <p className="mt-2 font-semibold text-saffron">{profile.motto}</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-bold uppercase tracking-widest text-white">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-saffron">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-white">Connect</p>
          <div className="mt-4 flex gap-3">
            <a href={profile.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-saffron hover:text-ink">
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-saffron hover:text-ink">
              <Mail className="h-5 w-5" />
            </a>
          </div>
          <a href="#join" className="btn-primary mt-6 !py-2.5">Join the Movement</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Bharatpur, Chitwan, Nepal</p>
        </div>
      </div>
    </footer>
  );
}
