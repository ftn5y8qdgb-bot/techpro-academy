# TechPro Academy

Minimales Testprojekt fuer eine einfache Lernplattform mit Next.js und Tailwind CSS.

## Seiten

- Startseite mit kurzer Vorstellung und Call-to-Action
- Kursuebersicht mit drei Kurskarten
- Kursdetails fuer Sales, Marketing und Kommunikation
- Kontaktformular als optische Demo
- Kalenderseite mit externem Calendly-Platzhalter

## Calendly-Link aendern

Der Buchungslink liegt zentral in:

```ts
src/lib/courses.ts
```

Dort kann `calendlyUrl` spaeter ersetzt werden.

## Lokal starten

```bash
npm install
npm run dev
```

Danach die Website im Browser unter `http://localhost:3000` oeffnen.
