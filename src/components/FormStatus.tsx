import { CircleCheck, TriangleAlert } from "lucide-react";
import type { Status } from "./useForm";

export function FormError({ status }: { status: Status }) {
  if (status.state !== "error") return null;
  return (
    <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {status.message}
    </p>
  );
}

export function FormSuccess({ title, text, onReset, again, dark }: { title: string; text: string; onReset: () => void; again: string; dark?: boolean }) {
  return (
    <div role="status" className="flex flex-col items-center py-10 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
        <CircleCheck className="h-8 w-8" />
      </span>
      <p className={`mt-5 font-display text-2xl font-bold ${dark ? "text-white" : "text-ink"}`}>{title}</p>
      <p className={`mt-2 max-w-sm ${dark ? "text-white/70" : "text-slate-600"}`}>{text}</p>
      <button onClick={onReset} className={`mt-6 text-sm font-semibold underline underline-offset-4 ${dark ? "text-accent" : "text-brand"}`}>
        {again}
      </button>
    </div>
  );
}
