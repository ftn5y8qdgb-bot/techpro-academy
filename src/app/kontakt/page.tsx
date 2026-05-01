export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-14 md:py-20">
      <p className="text-sm font-semibold uppercase text-teal-700">
        Kontakt
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">
        Schreib uns eine Nachricht
      </h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">
        Dieses Formular ist fuer die Testversion nur optisch vorbereitet. Eine
        echte E-Mail-Funktion kann spaeter ergaenzt werden.
      </p>

      <form className="mt-10 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-5">
          <label className="grid gap-2 text-sm font-medium text-slate-800">
            Name
            <input
              type="text"
              name="name"
              placeholder="Max Mustermann"
              className="min-h-11 rounded-md border border-slate-300 px-3 text-base outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-800">
            E-Mail
            <input
              type="email"
              name="email"
              placeholder="max@example.com"
              className="min-h-11 rounded-md border border-slate-300 px-3 text-base outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-800">
            Nachricht
            <textarea
              name="message"
              rows={6}
              placeholder="Worum geht es?"
              className="rounded-md border border-slate-300 px-3 py-3 text-base outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            />
          </label>
          <button
            type="button"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 sm:w-auto"
          >
            Nachricht senden
          </button>
        </div>
      </form>
    </section>
  );
}
