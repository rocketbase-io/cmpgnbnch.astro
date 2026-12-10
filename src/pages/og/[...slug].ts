import type { APIRoute, GetStaticPaths } from 'astro';
import { generateOGImage } from '@/lib/og';

/** Ein OG-Bild pro Seite; der Slug entspricht dem Pfad (siehe components/seo/SEO.astro). */
const PAGES = [
  {
    slug: 'index',
    title: 'Marketing, das anzieht. Und Zahlen, die es beweisen.',
    description: 'Posts, Reels und Briefe mit KI entwerfen, einplanen und auswerten, vom Euro bis zum Lead.',
  },
  {
    slug: 'ideenboard',
    eyebrow: 'Ideenboard',
    title: 'Sag, was anders werden soll. Nicht, wie.',
    description: 'Ideen als Karten, die KI überarbeitet in Runden, im Stil eurer Marke.',
  },
  {
    slug: 'auswertung',
    eyebrow: 'Auswertung',
    title: 'Was hat der Post gebracht? In Euro.',
    description: 'Ausgaben aus Meta, Leads von eurer Website, nebeneinander je Anzeige.',
  },
  {
    slug: 'kanaele',
    eyebrow: 'Kanäle',
    title: 'Drei Kanäle. Eine Ansicht.',
    description: 'Instagram, Facebook und LinkedIn nebeneinander, plus fremde Profile im Blick.',
  },
  { slug: 'briefaktionen', eyebrow: 'Briefaktionen', title: 'Ein Brief, der zeigt statt erzählt.', description: 'Je Empfänger geschrieben, über LetterXpress verschickt, per QR-Code nachverfolgt.' },
  { slug: 'social-media-posts-mit-ki', eyebrow: 'Posts mit KI', title: 'Social-Media-Posts mit KI erstellen', description: 'Mit euren Farben, eurem Tonfall und euren Bildern statt jedes Mal bei null.' },
  { slug: 'social-media-planen', eyebrow: 'Planen', title: 'Social Media planen für kleine Unternehmen', description: 'Freigeben, Termin wählen, der Post geht von selbst raus.' },
  { slug: 'meta-anzeigen-auswerten', eyebrow: 'Anzeigen', title: 'Meta-Anzeigen auswerten: Kosten pro Lead', description: 'Ausgaben aus Meta, Anfragen von eurer Website, in einer Zeile.' },
  { slug: 'werbebrief-mit-qr-code', eyebrow: 'Briefaktionen', title: 'Werbebrief an Firmenkunden mit QR-Code', description: 'Jeder Brief auf den Empfänger zugeschnitten, mit Beispielseite.' },
  { slug: 'kontakt', eyebrow: 'Kontakt', title: 'Schreib uns.', description: 'Fragen zu campaignbench, zur Beta oder zu euren Kanälen.' },
  { slug: 'impressum', title: 'Impressum' },
  { slug: 'datenschutz', title: 'Datenschutz' },
  { slug: '404', title: 'Seite nicht gefunden' },
];

export const getStaticPaths: GetStaticPaths = () =>
  PAGES.map((p) => ({ params: { slug: `${p.slug}.png` }, props: p }));

export const GET: APIRoute = async ({ props }) => {
  const p = props as (typeof PAGES)[number];
  const buffer = await generateOGImage({ title: p.title, description: p.description, eyebrow: p.eyebrow });
  return new Response(new Uint8Array(buffer), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
