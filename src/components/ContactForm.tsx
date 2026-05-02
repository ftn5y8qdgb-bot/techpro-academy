"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm font-medium text-slate-200">
          Name
          <input
            type="text"
            name="name"
            required
            placeholder="Max Mustermann"
            className="min-h-11 rounded-md border border-white/10 bg-slate-950 px-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-200">
          E-Mail
          <input
            type="email"
            name="email"
            required
            placeholder="max@example.com"
            className="min-h-11 rounded-md border border-white/10 bg-slate-950 px-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-200">
          Nachricht
          <textarea
            name="message"
            required
            rows={6}
            placeholder="Wobei können wir helfen?"
            className="rounded-md border border-white/10 bg-slate-950 px-3 py-3 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
          />
        </label>
        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-cyan-300 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 sm:w-auto"
        >
          Nachricht senden
        </button>
        {submitted ? (
          <p className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-medium text-emerald-200">
            Danke. Deine Nachricht wurde in dieser Demo erfasst. Eine echte E-Mail-Funktion kann später ergänzt werden.
          </p>
        ) : null}
      </div>
    </form>
  );
}
