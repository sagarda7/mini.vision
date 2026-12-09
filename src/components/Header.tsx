"use client";
import { useEffect, useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import type { Content } from "@/content";

type Props = Pick<Content, "nav" | "ui" | "profile" | "switchLang">;

export function Header({ nav, ui, profile, switchLang }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;
  const langLink = (
    <a
      href={switchLang.href}
      hrefLang={switchLang.hrefLang}
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-brand/40 hover:bg-brand-light hover:text-brand"
    >
      <Languages className="h-4 w-4" /> {switchLang.label}
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white/95 shadow-lg shadow-brand/10 backdrop-blur" : "bg-white/70 backdrop-blur-sm"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-3 lg:h-20">
        <a href="#top" className="flex min-w-0 items-center gap-3 text-brand" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand font-display text-sm font-extrabold text-white shadow-md shadow-brand/30">
            MK
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-bold">{profile.name}</span>
            <span className="block truncate text-[11px] text-slate-500">
              {profile.party} · {profile.district}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-ink transition hover:bg-brand-light hover:text-brand"
            >
              {l.label}
            </a>
          ))}
          <span className="ml-2">{langLink}</span>
          <a href="#join" className="btn-primary ml-2 !py-2.5">
            {ui.join}
          </a>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          {langLink}
          <button
            className="grid h-10 w-10 place-items-center rounded-lg text-ink hover:bg-brand-light"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? ui.closeMenu : ui.openMenu}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="container-x border-t border-slate-100 pb-6 pt-2 xl:hidden" aria-label="Mobile">
          {nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-semibold text-ink hover:bg-brand-light hover:text-brand"
            >
              {l.label}
            </a>
          ))}
          <a href="#join" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">
            {ui.join}
          </a>
        </nav>
      )}
    </header>
  );
}
