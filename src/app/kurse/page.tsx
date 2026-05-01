import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/lib/courses";

export default function CoursesPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase text-teal-700">
          Kursangebot
        </p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">
          Kurse fuer berufliche Weiterentwicklung
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          Waehle einen Kursbereich und sieh dir die wichtigsten Inhalte an.
          Preise sind Platzhalter und koennen spaeter angepasst werden.
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </section>
  );
}
