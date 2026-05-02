import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";
import { SolutionCard } from "@/components/SolutionCard";
import { audiences, processSteps, solutions } from "@/lib/site";

export default function Home() {
  return (
    <div className="bg-slate-950">
      <section className="relative overflow-hidden border-b border-white/10 bg-slate-950">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
          <div>
            <p className="text-sm font-semibold uppercase text-cyan-300">
              Arivon - IT & KI Agentur
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold text-white sm:text-6xl">
              Intelligente digitale Lösungen für dein Unternehmen
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Wir helfen KMU mit Websites, KI, Automatisierung und IT Support zu wachsen.
              Klar, modern und so aufgebaut, dass digitale Lösungen im Alltag wirklich helfen.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/kontakt">Kostenlose Beratung buchen</ButtonLink>
              <ButtonLink href="/leistungen" variant="secondary">
                Unsere Leistungen
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-cyan-950/30">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm font-semibold text-white">Arivon Intelligence Stack</p>
                <p className="mt-1 text-xs text-slate-400">Website, KI, Prozesse, Support</p>
              </div>
              <span className="rounded-md bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                Online
              </span>
            </div>
            <div className="grid gap-4 py-5">
              {[
                ["Website", "Klare Positionierung und Buchungsflow"],
                ["KI", "Antworten, Inhalte und Routineaufgaben"],
                ["Support", "Geräte, Netzwerk und Alltagshilfe"]
              ].map(([label, text]) => (
                <div key={label} className="grid gap-2 rounded-md border border-white/10 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold text-white">{label}</p>
                    <span className="h-2 w-20 rounded-full bg-cyan-300" />
                  </div>
                  <p className="text-sm text-slate-400">{text}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-3">
              <div>
                <p className="text-2xl font-bold text-white">4</p>
                <p className="text-xs text-slate-400">Leistungsbereiche</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">3</p>
                <p className="text-xs text-slate-400">Arbeitsphasen</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">MVP</p>
                <p className="text-xs text-slate-400">Schnell startklar</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <SectionHeader
          eyebrow="Unsere Lösungen"
          title="Alles, was KMU für den nächsten digitalen Schritt brauchen"
          description="Vom ersten professionellen Webauftritt bis zur Automatisierung im Hintergrund: Arivon baut Lösungen, die verständlich bleiben."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <SolutionCard key={solution.title} {...solution} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <SectionHeader
            eyebrow="Für wen ist das"
            title="Für Unternehmen, die digital wachsen wollen"
            description="Wir arbeiten besonders gern mit kleinen und mittleren Unternehmen, die klare Ergebnisse statt komplizierter Technik suchen."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {audiences.map((audience) => (
              <article key={audience.title} className="rounded-lg border border-white/10 bg-slate-950/70 p-6">
                <h3 className="text-xl font-semibold text-white">{audience.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{audience.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <SectionHeader
          eyebrow="So arbeiten wir"
          title="Einfacher Prozess, klare Umsetzung"
          description="Wir halten die Zusammenarbeit schlank und transparent, damit aus Ideen schnell nutzbare digitale Lösungen werden."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {processSteps.map((step) => (
            <article key={step.title} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
              <p className="text-sm font-bold text-cyan-300">{step.step}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-900">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-cyan-300">Nächster Schritt</p>
            <h2 className="mt-3 text-3xl font-bold text-white">Starte jetzt deine Digitalisierung</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-300">
              Lass uns kurz anschauen, welche Lösung für dein Unternehmen den größten Hebel hat.
            </p>
          </div>
          <ButtonLink href="/kontakt">Kostenlose Beratung buchen</ButtonLink>
        </div>
      </section>
    </div>
  );
}
