import type { APIRoute } from 'astro';
import siteConfig from '@/config/site.config';
import { startFaqs, ideenFaqs, auswertungFaqs, kanaeleFaqs, guideFaqs, type FaqItem } from '@/data/faqs';

/**
 * /llms-full.txt: der fachliche Inhalt der Website in einem Abruf, als Markdown.
 *
 * Ergänzt /llms.txt (dort nur der Index). Die Texte fassen zusammen, was die Seiten zeigen;
 * die FAQs kommen aus src/data/faqs.ts und bleiben so synchron mit den Seiten.
 * Regel wie überall: nur behaupten, was geplant oder gebaut ist (siehe CLAUDE.md).
 */
const faqBlock = (items: FaqItem[]) => items.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n');

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || `${siteConfig.url}/`).replace(/\/$/, '');
  const body = `# ${siteConfig.name}: vollständige Inhalte

> ${siteConfig.description}

campaignbench ist eine Web-App für Betriebe und kleine Agenturen, die ihr Marketing selbst machen. Ideen entstehen mit KI auf einem Board, werden freigegeben und eingeplant und danach ausgewertet: von den Werbeausgaben bei Meta bis zu den Leads auf der eigenen Website.

- Status: in Entwicklung. Warteliste über den Fragebogen auf ${base}/#warteliste
- Anbieter: ${siteConfig.legalName}, ${siteConfig.address?.street}, ${siteConfig.address?.zip} ${siteConfig.address?.city}. Kontakt: ${siteConfig.email}, ${base}/kontakt/

## Ideenboard

Quelle: ${base}/ideenboard/

- Ideen sind Karten mit fertigem Motiv: Einzelbild, Karussell oder Reel, je für Instagram, Facebook oder LinkedIn.
- Eine Karte wählen und in Worten sagen, was sich ändern soll. Die KI legt eine neue Runde an; frühere Runden bleiben erhalten.
- Ohne Auswahl arbeitet die KI am ganzen Board, etwa „Fünf neue Ideen“ oder „Was fehlt dem Board?“.
- Kontext für die KI: Tonfall, Zielgruppen, Marke, Wörter, die nie vorkommen sollen, Belege. Dazu Bilderpool und Layouts.
- Verworfene Ideen werden mit Grund abgelegt und nicht erneut vorgeschlagen.

## Posts-Board und Kanäle

Quelle: ${base}/kanaele/

- Spalten In Arbeit, Bereit, Veröffentlicht. Freigeben und Termin wählen, danach geht der Post zur geplanten Zeit raus. Wochenansicht als Kalender.
- Verbundene Kanäle: Instagram (Business- und Creator-Konten), Facebook-Seiten, LinkedIn-Unternehmensseiten. Texte je Kanal.
- Zahlen je Post (Aufrufe, Likes, Kommentare, Speicherungen) und je Format.
- Geplant: fremde öffentliche Profile beobachten (Formate, Takt, Likes je Post, Zusammenfassung durch die KI).

## Auswertung

Quelle: ${base}/auswertung/

- Je Kampagne und Anzeige: Ausgaben, Impressionen, Reichweite und Klicks aus dem Meta-Werbekonto, Besucher, Kontaktschritte und Leads von der eigenen Website. Kosten je Schritt.
- Anzeigen sortieren und pausieren; pausierte zählen in der Summe weiter.
- Trichter je Funnel-Seite mit dem größten Verlust markiert; Vergleich mehrerer Einstiegsseiten (Tore).
- Zahlen aus Meta alle 15 Minuten. Zählung auf der Website ohne Cookies, Zuordnung über die Kampagnen-Kennung in der URL.

## Briefaktionen

Quelle: ${base}/briefaktionen/

- Persönliche Briefe an Firmenkunden: Die KI schreibt den Einstieg je Empfänger aus der Website der Firma, eine zweite Prüfung liest gegen, freigegeben wird von euch.
- Im Brief liegt ein Beispiel, das für diese Firma gebaut ist, mit QR-Code dorthin.
- Druck und Versand über LetterXpress (Farbe oder schwarz-weiß, ein- oder beidseitig). Vorprüfung: Anschrift im Sichtfenster, Sperrliste.
- Jeder QR-Code trägt die Kennung seines Empfängers: Scan-Zeitpunkt, Verweildauer, Klicks, Terminbuchung, ohne Cookies. Scans und Termine zählen in die Auswertung.

## Begleitung

Quelle: ${base}/#begleitung

In der Beta richten wir campaignbench mit jedem Team gemeinsam ein (Markenkontext, Kanäle, Bilderpool), begleiten die erste Kampagne und schauen nach zwei Wochen zusammen in die Auswertung. Die Beta ist kostenlos; Preise stehen noch nicht fest.

## Fahrplan

- In der Beta: Ideenboard, Posts-Board und Kalender, Instagram, Facebook, LinkedIn, Kampagnen-Auswertung für Meta, Trichter der Funnel-Seiten, Briefaktionen.
- Als Nächstes: fremde Profile beobachten, Funnel-Seiten und Quiz aus dem Kampagnen-Briefing, mehrere Kunden für Agenturen.
- Später: Budgetplanung über Monate und Kanäle, TikTok, Google Ads.

## Häufige Fragen

${faqBlock(startFaqs)}

## Fragen zum Ideenboard

${faqBlock(ideenFaqs)}

## Fragen zur Auswertung

${faqBlock(auswertungFaqs)}

## Fragen zu den Kanälen

${faqBlock(kanaeleFaqs)}

## Weitere Fragen

${faqBlock(Object.values(guideFaqs).flat())}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
