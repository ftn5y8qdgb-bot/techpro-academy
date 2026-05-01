import { ButtonLink } from "@/components/ButtonLink";
import { calendlyUrl } from "@/lib/courses";

export default function CalendarPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-14 md:py-20">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <p className="text-sm font-semibold uppercase text-teal-700">
          Terminbuchung
        </p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">
          Beratungstermin buchen
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          Buche einen unverbindlichen Termin, um den passenden Kurs fuer dich
          oder dein Team zu finden. Der Link fuehrt zu einem externen Kalender
          und kann spaeter zentral in der Kursdatei angepasst werden.
        </p>
        <div className="mt-8">
          <ButtonLink href={calendlyUrl}>Termin buchen</ButtonLink>
        </div>
      </div>
    </section>
  );
}
