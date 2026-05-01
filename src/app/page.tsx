import { ButtonLink } from "@/components/ButtonLink";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/lib/courses";

export default function Home() {
  return (
    <div>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-24">
          <div>
            <p className="text-sm font-semibold uppercase text-teal-700">
              Berufliche Weiterbildung
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold text-slate-950 sm:text-5xl">
              TechPro Academy
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Eine einfache Lernplattform fuer kompakte Kurse in Sales,
              Marketing und Kommunikation. Klar aufgebaut, praxisnah und ideal
              fuer Teams, die schnell ins Handeln kommen wollen.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/kalender">Termin buchen</ButtonLink>
              <ButtonLink href="/kurse" variant="secondary">
                Kurse ansehen
              </ButtonLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
            <div className="aspect-[4/3] bg-[url('/academy-workshop.svg')] bg-cover bg-center" />
            <div className="grid gap-4 p-6">
              <div>
                <p className="text-sm font-semibold text-slate-950">Praxisnah</p>
                <p className="mt-1 text-sm text-slate-600">Kompakte Trainings fuer den beruflichen Alltag</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-950">Einfach buchbar</p>
                <p className="mt-1 text-sm text-slate-600">Terminvereinbarung ueber externen Kalender</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-teal-700">
              Kurse
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-950">
              Beliebte Lernbereiche
            </h2>
          </div>
          <ButtonLink href="/kurse" variant="secondary">
            Alle Kurse
          </ButtonLink>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
}
