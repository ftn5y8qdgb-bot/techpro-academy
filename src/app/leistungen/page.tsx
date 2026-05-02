import { SectionHeader } from "@/components/SectionHeader";
import { SolutionCard } from "@/components/SolutionCard";
import { serviceGroups, solutions } from "@/lib/site";

export const metadata = {
  title: "Leistungen | Arivon"
};

export default function ServicesPage() {
  return (
    <div className="bg-slate-950">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionHeader
          eyebrow="Leistungen"
          title="Digitale Lösungen, die verständlich bleiben"
          description="Arivon verbindet moderne Websites, KI, Automatisierung, Marketing und IT Support zu klaren Paketen für KMU."
          level="h1"
        />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-5 md:grid-cols-2">
          {solutions.map((solution) => (
            <SolutionCard key={solution.title} {...solution} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <div className="grid gap-6">
            {serviceGroups.map((group) => (
              <article key={group.title} className="rounded-lg border border-white/10 bg-slate-950/70 p-6">
                <h2 className="text-2xl font-bold text-white">{group.title}</h2>
                <ul className="mt-5 grid gap-3 text-slate-300 md:grid-cols-3">
                  {group.services.map((service) => (
                    <li key={service} className="rounded-md border border-white/10 bg-white/[0.03] p-4 leading-7">
                      {service}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
