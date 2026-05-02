import { ButtonLink } from "@/components/ButtonLink";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeader } from "@/components/SectionHeader";
import { calendlyUrl } from "@/lib/site";

export const metadata = {
  title: "Kontakt | Arivon"
};

export default function ContactPage() {
  return (
    <div className="bg-slate-950">
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-20">
        <div>
          <SectionHeader
            eyebrow="Kontakt & Buchung"
            title="Lass uns über deine digitale Lösung sprechen"
            description="Buche eine kostenlose Beratung oder sende eine kurze Nachricht. Der Kalenderlink ist als Platzhalter eingebunden und kann später zentral ersetzt werden."
            level="h1"
          />
          <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.04] p-6">
            <p className="text-sm font-semibold uppercase text-cyan-300">Terminbuchung</p>
            <h2 className="mt-3 text-2xl font-bold text-white">Kostenlose Beratung buchen</h2>
            <p className="mt-3 leading-7 text-slate-300">
              Der Button führt zu Calendly. Den Link kannst du später in der Datei für Website-Daten austauschen.
            </p>
            <div className="mt-6">
              <ButtonLink href={calendlyUrl}>Termin öffnen</ButtonLink>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
