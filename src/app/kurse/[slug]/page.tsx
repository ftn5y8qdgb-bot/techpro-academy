import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { courses, getCourse } from "@/lib/courses";

type CourseDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug
  }));
}

export async function generateMetadata({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const course = getCourse(slug);

  return {
    title: course ? `${course.title} | TechPro Academy` : "Kurs | TechPro Academy"
  };
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const course = getCourse(slug);

  if (!course) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl px-5 py-14 md:py-20">
      <p className="text-sm font-semibold uppercase text-teal-700">
        Kursdetails
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">
        {course.title}
      </h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">{course.description}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Dauer</p>
          <p className="mt-1 text-xl font-semibold text-slate-950">{course.duration}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Preis</p>
          <p className="mt-1 text-xl font-semibold text-slate-950">{course.price}</p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-2xl font-bold text-slate-950">Lernziele</h2>
          <ul className="mt-5 space-y-3 text-slate-700">
            {course.goals.map((goal) => (
              <li key={goal} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-700" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-2xl font-bold text-slate-950">Geeignet fuer</h2>
          <p className="mt-5 leading-7 text-slate-700">{course.audience}</p>
        </section>
      </div>

      <div className="mt-10">
        <ButtonLink href="/kalender">Termin buchen</ButtonLink>
      </div>
    </section>
  );
}
