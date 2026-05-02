import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "Über uns | Arivon"
};

export default function AboutPage() {
  return (
    <div className="bg-slate-950">
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.95fr_1.05fr] md:items-start md:py-20">
        <SectionHeader
          eyebrow="Über Arivon"
          title="Wissen und Intelligenz für einfache digitale Lösungen"
          description="Der Name Arivon stammt von Arivu, dem tamilischen Wort für Wissen und Intelligenz. Genau dafür steht die Marke: moderne Technik, die für Unternehmen verständlich und nutzbar wird."
          level="h1"
        />

        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-2xl font-bold text-white">Unsere Haltung</h2>
          <div className="mt-6 grid gap-4">
            {[
              "Moderne Technologien sollen Arbeit leichter machen, nicht komplizierter.",
              "Gute digitale Lösungen beginnen mit klarer Beratung und verständlicher Struktur.",
              "Kundenorientierung bedeutet, den echten Alltag von KMU ernst zu nehmen."
            ].map((item) => (
              <p key={item} className="rounded-md border border-white/10 bg-slate-950/70 p-4 leading-7 text-slate-300">
                {item}
              </p>
            ))}
          </div>
          <div className="mt-7">
            <ButtonLink href="/kontakt">Kostenlose Beratung buchen</ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-3xl font-bold text-white">Unsere Vision</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
            Wir wollen Unternehmen digital voranbringen, indem wir Wissen, KI und pragmatische Umsetzung verbinden.
            Das Ergebnis sollen Lösungen sein, die professionell wirken, leicht bedienbar sind und Wachstum unterstützen.
          </p>
        </div>
      </section>
    </div>
  );
}
