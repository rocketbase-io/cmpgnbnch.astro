# campaignbench.io

Die Marketing-Website von campaignbench, der Werkbank für Kampagnen: Social-Media-Posts, Webinhalte und Briefaktionen mit KI entwerfen, einplanen und auswerten. Vorbild für die Funktionen ist das Sales-Tool unter sales.rocketbase.io, vereinfacht. Die Seite läuft statisch auf Netlify unter **campaignbench.io**.

Technisch ist sie eine Kopie von `tmbnch.astro`: Astro 7, Tailwind CSS v4, TypeScript, pnpm, Node 24.

## Loslegen

```sh
pnpm install
cp .env.example .env.local   # einmalig, dann ausfüllen
pnpm dev          # nur Astro, http://localhost:4321
pnpm dev:netlify  # Astro plus Functions, Redirects und Forms, http://localhost:8888
pnpm build      # statischer Build nach dist/
pnpm check      # astro check (Typen)
pnpm lint
```

## Seiten

| Pfad | Inhalt |
|---|---|
| `/` | Startseite: Hero mit Ideenboard, drei Säulen, Produkt-Tour, Briefaktionen, KI-Prinzipien, Begleitung, Team mit echten Zahlen, Fahrplan, Funktionen, FAQ, Warteliste |
| `/ideenboard/` | Ideenboard, Markenkontext, Formate, Posts-Board |
| `/auswertung/` | Kampagne mit Kennzahlen, Trichter, Vergleich der Tore, Quellen |
| `/kanaele/` | Eigene Kanäle, beobachtete Profile, Veröffentlichen |
| `/briefaktionen/` | Der Brief, Schreiben je Empfänger, Versand über LetterXpress mit Vorprüfung, QR-Code verfolgen |
| `/social-media-posts-mit-ki/`, `/social-media-planen/`, `/meta-anzeigen-auswerten/`, `/werbebrief-mit-qr-code/` | Anwendungsseiten für die Suche, je mit einem Dummy, Fließtext und FAQ (`guideFaqs` in `src/data/faqs.ts`, Links in `guides` in `navigation.ts`) |
| `/kontakt/` | Kontaktformular |
| `/impressum/`, `/datenschutz/` | Rechtstexte, Betreiber ist die rocketbase.io software productions GmbH |

OG-Bilder erzeugt `src/lib/og.ts` mit Satori (Magnet-Illustration rechts). `pnpm og:capture` kann sie wie bei timebench durch Screenshots ersetzen.

## Die klickbaren Dummies

Die Produktansichten sind kein Screenshot. Sie werden im Browser aus Beispieldaten aufgebaut und lassen sich anklicken, mit der Maus und auf dem Handy per Tippen. Alle Daten gehören zur erfundenen „Rösterei Kornblume“; echte Kunden und Zahlen aus dem Sales-Tool gehören nicht auf die Seite.

| `kind` | Ansicht | Datei |
|---|---|---|
| `compose` | Neue Idee: Fotos, Logo und ein Satz ergeben drei Vorschläge | `compose.ts` |
| `board` | Ideenboard mit Karten und KI-Chat (Runden, neue Ideen, aufs Posts-Board) | `board.ts` |
| `posts` | Posts-Board (In Arbeit, Bereit, Veröffentlicht) und Wochenkalender | `posts.ts` |
| `campaign` | Kampagne: Kennzahlen, Anzeigen sortieren und pausieren, KI-Hinweis | `campaign.ts` |
| `funnel` | Trichter der Funnel-Seite mit Verlauf je Tag | `funnel.ts` |
| `channels` | Instagram, Facebook, LinkedIn und beobachtete Profile | `channels.ts` |
| `letter` | Briefaktion: Firmenliste, Auftrag und Layout oben, darunter der Stapel zum Durchblättern mit gelb markierten individuellen Stellen und dem Verlauf von LetterXpress bis Termin | `letter.ts` |

- Eingebunden mit `<Demo kind="board" />` (`src/components/demo/Demo.astro`), `opts={{ compact: true }}` gibt die kleine Fassung für den Hero.
- Die Logik liegt in `src/scripts/demo/`, Beispieldaten nur in `data.ts`. `motif.ts` setzt die Post-Vorschauen aus Foto, Logo, Layout und Text zusammen.
- `DemoTour.astro` setzt mehrere Dummies hinter Tabs in einen App-Rahmen (`AppFrame.astro`).

## Fotos der Dummies

Die Post-Motive der Beispielmarke bestehen aus Stockfotos (`src/assets/demo/`, 800 × 1000 px), dem Kornblume-Logo aus `motif.ts` und drei Layouts (`photo`, `split`, `type`). Die Fotos stammen von Unsplash und stehen unter der Unsplash-Lizenz (kostenlos, auch gewerblich, ohne Pflicht zur Nennung):

| Datei | Fotograf | Quelle |
|---|---|---|
| `barista.webp` | Liah Martens | https://unsplash.com/photos/woman-pouring-liquid-on-mug-FYi77wFzOEg |
| `roester.webp` | Battlecreek Coffee Roasters | https://unsplash.com/photos/man-operating-silver-metal-machine-IbZFP9eAIic |
| `bohnen.webp` | Scott Soltys-Curry | https://unsplash.com/photos/a-close-up-of-a-machine-making-coffee-beans-_7CVm353m7A |
| `aufguss.webp` | Jakob Owens | https://unsplash.com/photos/person-pouring-tea-on-black-ceramic-mug-sXmrTBMkj7M |
| `buero.webp` | Cherrydeck | https://unsplash.com/photos/woman-in-gray-sweater-sitting-beside-woman-in-gray-sweater-MtHiQ8NCIoM |
| `tasse.webp` | Nathan Dumlao | https://unsplash.com/photos/cappuccino-coffee-in-mug-tA90pRfL2gM |
| `tuete.webp` | Ben Moreland | https://unsplash.com/photos/black-coffee-beans-pack-O6l12PKoQsc |

Die Ansicht „Neue Idee“ (`compose.ts`) zeigt, was hineingeht (Fotos, Logo, Farben, ein Satz) und was herauskommt (drei Vorschläge je Idee, Texte in `COMPOSE` in `data.ts`).

## Echte Zahlen und Motive

Der Abschnitt „Wer dahintersteckt“ (`src/components/site/Team.astro`) zeigt echte Daten: vier Software-Check-Posts von rocketbase.io (aus `rcktbs.astro/src/assets/instagram`, der Eisberg aus `rcktbs-sales`, verkleinert nach `src/assets/proof/`; der Eisberg fährt per CSS langsam nach unten) und den Trichter der eigenen Funnel-Seiten über 30 Tage. Die Zahlen kommen aus dem Sales-Backend:

```sh
curl -H "X-Api-Token: $SALES_API_TOKEN" "$SALES_API_URL/api/website-stats/funnel?days=30"
```

`total.visitors`, `contactReached`, `formStarted` und `leads` gemeinsam in `Team.astro` ersetzen und `stand` anpassen. Der Brief-Dummy (`letter.ts`) zeigt den echten Brief von rocketbase.io aus der Welle „Beispielangebot“, mit erfundenen Empfängern, Anschriften und Verläufen; echte Empfänger gehören nicht auf die Seite. Alle anderen Ansichten bleiben bei der erfundenen Rösterei.

## Beta-Fragebogen und Kontakt

Der Block `#warteliste` (`BetaSection.astro`) enthält den Fragebogen: Rolle, genutzte Werkzeuge (Mehrfachauswahl), bespielte Kanäle (Mehrfachauswahl), Zeitaufwand pro Woche, dann Wunsch-Freitext und Kontaktdaten. Bei Mehrfachauswahl geht eine Antwort mit allen IDs kommagetrennt ins CRM. Fragen und IDs stehen in `src/data/beta.ts`. Das Feld im Hero (`BetaStart.astro`) trägt die Mail-Adresse nur vor und springt zum Fragebogen.

Beide Formulare laufen wie auf rocketbase.io:

- `/api/beta` (`netlify/functions/beta.ts`) und `/api/contact` (`contact.ts`) legen jeden Eintrag zuerst in Netlify Blobs ab (Store `funnel-leads`) und stellen ihn dann an `SALES_API_URL/api/public/funnel-events` zu. Im CRM heißen die Strecken `campaignbench-beta` und `campaignbench-kontakt`.
- `lead-redeliver.ts` liefert alle zehn Minuten nach, was nicht angekommen ist.
- Wer ohne JavaScript absendet, bekommt einen Bestätigungsschritt (`netlify/lib/human-check.ts`).

Nach dem Absenden zeigt der Fragebogen einen Terminlink (`bookingUrl` in `src/config/site.config.ts`, Ereignis `Beta: Termin`). Mit `BETA_CONFIRMATION_ENABLED=true` und gesetztem `PLUNK_SECRET_KEY` schickt `beta.ts` der Person zusätzlich eine Eingangsbestätigung mit festem Text.

`pnpm test:e2e` baut die Seite und prüft mit Playwright alle Seiten bei 375 px, den Fragebogen (mit abgefangenem `/api/beta`, also ohne CRM-Eintrag) und eine Runde im Ideenboard.

Lokal testen mit `pnpm dev:netlify`. Für Testeinträge `SALES_API_URL` auf einen lokalen Dienst stellen, sonst landen sie im echten CRM.

## Umgebungsvariablen und Functions

Alle Variablen stehen mit Erklärung in `.env.example`. Lokal liegen die Werte in `.env.local`, die nicht eingecheckt wird; auf Netlify stehen sie unter Site configuration → Environment variables. Was mit `PUBLIC_` beginnt, landet im Browser-Code. Secrets bekommen dieses Präfix nie.

Serverless Functions liegen in `netlify/functions/`, eine Datei pro Function im v2-Format, Pfad als `export const config`. Variablen lesen sie über `env()` und `requireEnv()` aus `netlify/lib/env.ts`. `health.ts` antwortet unter `/api/health` und zeigt, ob Functions laufen.

`pnpm dev:netlify` holt die Netlify CLI per `pnpm dlx`, eine Installation ist nicht nötig.

## Analyse

Plausible lädt, sobald `PUBLIC_PLAUSIBLE_SCRIPT_ID` gesetzt ist (`src/components/seo/Plausible.astro`). Es setzt keine Cookies und braucht kein Einwilligungsbanner. Eigene Ereignisse laufen über `track()` in `src/lib/track.ts`:

| Ereignis | Wann | Eigenschaften |
|---|---|---|
| `Beta: E-Mail` | Mail im Hero eingetragen | `quelle` |
| `Beta: Rolle` | Frage 1 beantwortet | `quelle`, `rolle` |
| `Beta: Tools` | Frage 2 beantwortet | `quelle`, `tools` |
| `Beta: Kanäle` | Frage 3 beantwortet | `quelle`, `kanaele` |
| `Beta: Zeitaufwand` | Frage 4 beantwortet | `quelle`, `zeit` |
| `Beta: Abgeschickt` | Fragebogen angekommen | `quelle`, `rolle`, `zeit` |
| `Beta: Termin` | Klick auf den Terminlink nach dem Absenden | `quelle` |
| `Beta: Fehler` | Absenden gescheitert | `grund` |
| `Kontakt: Abgeschickt` | Kontaktformular angekommen | |
| `Demo` | erste Bedienung eines Dummys | `ansicht`, `seite` |
| `404` | Seite nicht gefunden | `pfad`, `von` |

Die `Beta`-Schritte ergeben den Trichter für die Abbruchquote. Jeder Name muss in Plausible unter Goals als Custom Event angelegt sein. Die Datenschutzerklärung zeigt den Plausible-Absatz nur, wenn die Variable gesetzt ist.

## Cookie-Banner und Meta

Banner (`src/components/ui/overlay/ConsentBanner`, Einstellungen in `src/config/consent.config.ts`), Meta-Pixel (`src/components/seo/MetaPixel.astro`) und Conversions API (in `netlify/functions/beta.ts`) stammen aus rcktbs.astro.

- Der Banner erscheint mit `PUBLIC_CONSENT_ENABLED=true` und kennt nur „Notwendig“ und „Marketing“. Plausible braucht keine Einwilligung.
- Das Pixel lädt erst nach Zustimmung zu „Marketing“. Ein abgeschickter Beta-Fragebogen meldet `Lead` im Browser und über die Conversions API mit derselben `eventId`, damit Meta ihn nur einmal zählt.
- Datensatz ist „campaignbench.io Web“ (`1695450795406492`) im Business-Portfolio der rocketbase.io GmbH, bewusst getrennt von rocketbase.io und timebench.
- Die Domain-Verifizierung steht in `PUBLIC_META_DOMAIN_VERIFICATION`. Nach dem Deploy unter Business-Einstellungen → Domains → campaignbench.io auf „Domain verifizieren“ klicken.
- „Cookie-Einstellungen“ im Footer öffnet die Auswahl erneut.

## Design

- **Logo:** `src/assets/branding/logomark.svg` ist der reduzierte Magnet (Nav, Favicon, App-Icons, OG), `logo-full.svg` der Magnet mit Mail, Like, Play und Herz (Hero, 404, OG). Quelle: `campaignbench-reduced.svg` und `campaignbench-full.svg` im Projektordner.
- **Farben** aus dem Logo, in `src/styles/tokens/primitives.css`: Ink `#17151a`, Papier `#fbf9f5`, Signal = Magnet-Rot `#e6031a`, Flare = Herz-Orange `#f59319` für die eine wichtige Zahl, Spark = Funken-Gelb `#fde059` als Textmarker, Mint nur für „läuft / veröffentlicht“.
- **Schriften:** Geist für Text und Headlines, Instrument Serif kursiv für ein Akzentwort (`.ser`), Geist Mono für Zahlen und Code. Alle über Fontsource selbst ausgeliefert.
- Theme in `src/styles/themes/campaignbench.css`, Seitenkomponenten in `src/styles/campaignbench.css`, Funktionsseiten in `solutions.css`, Dummies in `demos.css`.

## Deploy

`netlify.toml` baut mit `pnpm run build` und veröffentlicht `dist/`. `www.campaignbench.io` leitet auf `campaignbench.io` weiter. Die Domain muss im Netlify-Projekt noch eingetragen werden.
