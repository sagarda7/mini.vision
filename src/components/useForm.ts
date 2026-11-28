"use client";
import { useState } from "react";

export type Status = { state: "idle" | "loading" | "success" | "error"; message?: string; ref?: string };

/** Posts a form's fields as JSON to an API route and tracks the result. */
export function useFormSubmit(endpoint: string) {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "loading" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus({ state: "success", ref: data.ref });
    } catch (err) {
      setStatus({ state: "error", message: (err as Error).message });
    }
  }

  return { status, onSubmit, reset: () => setStatus({ state: "idle" }) };
}
