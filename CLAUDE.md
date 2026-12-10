# CLAUDE.md

Marketing-Website für campaignbench (campaignbench.io). Astro 7, Tailwind v4, TypeScript strict, pnpm, Node 24, statisch auf Netlify. Überblick und Befehle stehen in `README.md`. Grundgerüst aus `tmbnch.astro`.

## Produkt und Quelle

- campaignbench ist die vereinfachte, eigenständige Fassung des Sales-Tools unter sales.rocketbase.io: Ideenboard mit KI, Posts-Board, Kampagnen-Auswertung für Meta, Kennzahlen der Funnel-Seiten, Kanäle, Briefaktionen. Code des Tools: `/Users/marten/Development/2026/rcktbs-sales`.
- Das Produkt ist noch nicht fertig. Die Seite sammelt eine Warteliste. **Nur behaupten, was gebaut oder im Fahrplan steht** (Startseite `#fahrplan`). Funnel-Seiten, Budgetplanung, Beobachten fremder Profile, TikTok und Google Ads sind „als Nächstes“ oder „später“.
- Beispieldaten gehören zur erfundenen „Rösterei Kornblume“. Keine echten Kunden oder Namen aus dem Sales-Tool auf die Seite. Ausnahmen: `Team.astro` (eigene Posts und Trichterzahlen von rocketbase.io, mit Stand-Datum) und der Brief-Dummy (echter Brief von rocketbase.io, Empfänger erfunden). Erfundene Firmen und Personen heißen erkennbar nach Muster („Kanaltechnik Muster GmbH“, „Max Mustermann“, „Rösterei A“), damit keine echte Firma getroffen wird; keine ausgedachten, echt klingenden Namen und keine echten Orte in Anschriften. Siehe README „Echte Zahlen und Motive“.

## Aufbau

- Seiten in `src/pages/`, alle über `src/layouts/SiteLayout.astro`. `hasWaitlist` setzen, wenn die Seite einen `#warteliste`-Block hat.
- Navigation und Footer kommen aus `src/data/navigation.ts`. Ein `soon`-Eintrag erscheint ausgegraut.
- Bei einer neuen Seite auch `src/pages/og/[...slug].ts`, `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts` und die Seitenliste in `e2e/warteliste.e2e.ts` ergänzen, dann `pnpm og:capture <slug>`.
- Anwendungsseiten für die Suche (z. B. `/meta-anzeigen-auswerten/`) haben bewusst je einen eigenen Einstieg und Aufbau. Keine gemeinsame Schablone daraus machen.
- FAQs stehen in `src/data/faqs.ts` und speisen Seite, FAQ-Schema und `llms-full.txt`.
- Klickbare Dummies: `src/components/demo/` (Astro) und `src/scripts/demo/` (TypeScript, eine Datei pro Ansicht). Beispieldaten nur in `data.ts`, Post-Motive über `motif.ts` (Stockfotos in `src/assets/demo/`, drei Layouts). Keine gezeichneten Symbol-Motive: Die Dummies sollen aussehen wie Posts, die ein Betrieb wirklich veröffentlicht.
- Fragebogen der Warteliste: Fragen in `src/data/beta.ts`, `multi: true` erlaubt Mehrfachauswahl.
- Styles: Tokens in `src/styles/tokens/primitives.css` und `src/styles/themes/campaignbench.css`, Seitenkomponenten in `src/styles/campaignbench.css`, Dummies in `src/styles/demos.css`. Tailwind ist für Einzelfälle da.
- `src/components/ui/` ist die Komponentenbibliothek aus dem Boilerplate und wird derzeit kaum genutzt.

## Gestaltung

- Logo: Magnet. `src/assets/branding/logomark.svg` (reduziert) und `logo-full.svg` (mit Mail, Like, Play, Herz).
- Farben aus dem Logo: Signal = Magnet-Rot für Marke, Auswahl und KI. Flare = Herz-Orange nur für die eine wichtige Zahl (Leads, Kosten je Lead). Spark = Funken-Gelb als Textmarker (`.hl-under`). Mint bedeutet nur „läuft / veröffentlicht“. Primäraktionen sind Ink.
- Schriften: Geist, dazu Instrument Serif kursiv für genau ein Akzentwort pro Headline (`.ser`), Geist Mono für Zahlen.
- Jede Funktionsseite hat eine Akzentfarbe (`SiteLayout accent=…`: Ideenboard `signal`, Auswertung `flare`, Kanäle `mint`) und den zentrierten Hero `.shero`.
- Dummies müssen per Touch funktionieren: Tippen statt Ziehen, kein `touch-action: none`.
- Bei 375 px darf die Seite nicht horizontal scrollen. Breite Tabellen scrollen in ihrem eigenen Container.

## Texte

Deutsch, Du-Ansprache, Rechtstexte in Sie-Form. Konkrete Beispiele statt Superlativen.

## Datenschutz

Ohne Einwilligung setzt die Seite keine Cookies. Plausible zählt cookielos (`PUBLIC_PLAUSIBLE_SCRIPT_ID`). Das Meta-Pixel lädt nur nach Zustimmung im Cookie-Banner; neue Dienste mit Cookies gehören in eine Kategorie von `src/config/consent.config.ts`. Wer einen Dienst ergänzt, ergänzt im selben Commit `src/pages/datenschutz.astro`.

## Variablen und Functions

- Jede neue Variable kommt mit Kommentar in `.env.example`. Secrets nie mit `PUBLIC_`.
- Functions in `netlify/functions/` (v2, `export const config`), gemeinsamer Code in `netlify/lib/`.
