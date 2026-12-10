import type { APIRoute } from 'astro';
import siteConfig from '@/config/site.config';
import { guides } from '@/data/navigation';

/**
 * /llms.txt: kurze Inhaltsübersicht für Sprachmodelle (llmstxt.org).
 * Bei neuen Lösungsseiten hier ergänzen.
 */
const PAGES = [
  {
    path: 'ideenboard/',
    title: 'Ideenboard',
    text: 'Ideen für Einzelbilder, Karussells und Reels als Karten; die KI überarbeitet in Runden mit dem hinterlegten Markenkontext (Tonfall, Zielgruppen, Bilderpool, Layouts); fertige Entwürfe gehen aufs Posts-Board mit Freigabe und Termin.',
  },
  {
    path: 'auswertung/',
    title: 'Auswertung',
    text: 'Kampagnen und Anzeigen mit Ausgaben, Impressionen und Klicks aus Meta sowie Besuchern und Leads von der eigenen Website, Kosten je Schritt, Trichter der Funnel-Seiten, Vergleich mehrerer Einstiegsseiten (Tore).',
  },
  {
    path: 'kanaele/',
    title: 'Kanäle',
    text: 'Instagram, Facebook und LinkedIn verbinden, Posts planen und veröffentlichen, Zahlen je Post und Format; fremde öffentliche Profile beobachten (geplant).',
  },
  {
    path: 'briefaktionen/',
    title: 'Briefaktionen',
    text: 'Persönliche Briefe an Firmenkunden: Einstieg je Empfänger von der KI, Beispiel im Brief, Druck und Versand über LetterXpress mit Vorprüfung der Anschrift, QR-Code je Brief mit eigener Kennung (Scan, Verweildauer, Termin).',
  },
];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || `${siteConfig.url}/`).replace(/\/$/, '');
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

campaignbench ist eine Web-App für Betriebe und kleine Agenturen, die ihr Marketing selbst machen. Ideen für Social-Media-Posts, Webinhalte und Briefaktionen entstehen mit KI auf einem Board, werden freigegeben und eingeplant und danach ausgewertet: von den Werbeausgaben bei Meta bis zu den Leads auf der eigenen Website.

Status: in Entwicklung, Warteliste über den Fragebogen auf der Startseite. Betreiber: ${siteConfig.legalName}, Metropolregion Hamburg.

## Funktionen

${PAGES.map((p) => `- [${p.title}](${base}/${p.path}): ${p.text}`).join('\n')}

## Anwendungen

${guides.map((g) => `- [${g.label}](${base}${g.href})`).join('\n')}

## Volltext

- [Alle Inhalte in einer Datei](${base}/llms-full.txt): Funktionen, Fahrplan und häufige Fragen

## Rechtliches

- [Kontakt](${base}/kontakt/)
- [Impressum](${base}/impressum/)
- [Datenschutz](${base}/datenschutz/)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
