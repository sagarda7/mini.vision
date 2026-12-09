import type { Content } from "@/content";
import { Icon } from "./Icon";

export function Identities({ t }: { t: Content }) {
  return (
    <section className="relative -mt-px bg-white py-16">
      <div className="container-x">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {t.identities.map((i) => (
            <div
              key={i.title}
              className="group rounded-2xl border border-slate-100 bg-paper p-5 transition hover:-translate-y-1 hover:border-brand/20 hover:bg-white hover:shadow-xl hover:shadow-brand/5"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white">
                <Icon name={i.icon} className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-ink">{i.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
