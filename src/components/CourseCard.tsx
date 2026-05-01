import { ButtonLink } from "@/components/ButtonLink";
import type { Course } from "@/lib/courses";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-950">{course.title}</h2>
      <p className="mt-3 flex-1 text-slate-600">{course.description}</p>
      <dl className="mt-5 grid gap-2 text-sm text-slate-700">
        <div className="flex justify-between gap-4 border-t border-slate-100 pt-3">
          <dt>Dauer</dt>
          <dd className="font-semibold text-slate-950">{course.duration}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Preis</dt>
          <dd className="font-semibold text-slate-950">{course.price}</dd>
        </div>
      </dl>
      <div className="mt-6">
        <ButtonLink href={`/kurse/${course.slug}`} variant="secondary">
          Mehr erfahren
        </ButtonLink>
      </div>
    </article>
  );
}
