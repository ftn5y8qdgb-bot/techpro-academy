import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";
import { reference } from "@/lib/site";

export const metadata = {
  title: "Projekte | Arivon"
};

export default function ProjectsPage() {
  return (
    <div className="bg-slate-950">
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <SectionHeader
          eyebrow="Referenzen"
          title="Ein Beispiel, wie aus einer Idee ein klarer digitaler Auftritt wird"
          description="Für die MVP-Version zeigen wir ein kompaktes Beispielprojekt mit Problem, Lösung und Ergebnis."
          level="h1"
        />

        <article className="mt-10 rounded-lg border border-white/10 bg-white/[0.04] p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase text-cyan-300">Beispielprojekt</p>
              <h2 className="mt-3 text-3xl font-bold text-white">{reference.title}</h2>
            </div>
            <ButtonLink href="/kontakt">Beratung buchen</ButtonLink>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <section className="rounded-md border border-white/10 bg-slate-950/70 p-5">
              <h2 className="text-lg font-semibold text-white">Problem</h2>
              <p className="mt-3 leading-7 text-slate-300">{reference.problem}</p>
            </section>
            <section className="rounded-md border border-white/10 bg-slate-950/70 p-5">
              <h2 className="text-lg font-semibold text-white">Lösung</h2>
              <p className="mt-3 leading-7 text-slate-300">{reference.solution}</p>
            </section>
            <section className="rounded-md border border-white/10 bg-slate-950/70 p-5">
              <h2 className="text-lg font-semibold text-white">Ergebnis</h2>
              <p className="mt-3 leading-7 text-slate-300">{reference.result}</p>
            </section>
          </div>
        </article>
      </section>
    </div>
  );
}
