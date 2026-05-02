# Arivon

MVP Website fuer eine moderne IT- und KI-Agentur mit Next.js und Tailwind CSS.

## Seiten

- Startseite mit Hero, Leistungen, Zielgruppen, Prozess und Call-to-Action
- Leistungen mit digitalen Loesungen, Marketing & Growth, IT Support und Kursen
- Projekte/Referenzen mit Beispielprojekt
- Ueber uns mit Vision und Markenbedeutung
- Kontakt/Buchung mit Calendly-Platzhalter und optischem Formular

## Calendly-Link aendern

Der Buchungslink liegt zentral in:

```ts
src/lib/site.ts
```

Dort kann `calendlyUrl` spaeter ersetzt werden.

## Lokal starten

```bash
npm install
npm run dev
```

Danach die Website im Browser unter `http://localhost:3000` oeffnen.
