/**
 * Beispieldaten für die klickbaren Dummies. Alles erfunden: Die „Rösterei Kornblume“ steht für
 * einen kleinen Betrieb mit Onlineshop, Café und Firmenkunden. Echte Kunden und Zahlen aus
 * dem Sales-Tool gehören nicht hierher.
 */

export type ChannelKey = 'ig' | 'fb' | 'li' | 'web' | 'brief';
export type FormatKey = 'bild' | 'karussell' | 'reel';

export const CHANNELS: Record<ChannelKey, { name: string; short: string; color: string }> = {
  ig: { name: 'Instagram', short: 'IG', color: 'var(--ch-ig)' },
  fb: { name: 'Facebook', short: 'FB', color: 'var(--ch-fb)' },
  li: { name: 'LinkedIn', short: 'LI', color: 'var(--ch-li)' },
  web: { name: 'Website', short: 'Web', color: 'var(--ch-web)' },
  brief: { name: 'Brief', short: 'Brief', color: 'var(--ch-brief)' },
};

export const FORMATS: Record<FormatKey, string> = {
  bild: 'Einzelbild',
  karussell: 'Karussell',
  reel: 'Reel',
};

/** Motiv eines Posts: Hintergrund, Headline mit Akzentwort, kleine Illustration */
export interface Motif {
  theme: 'night' | 'cream' | 'flare' | 'mint';
  kicker: string;
  head: string;
  /** Wird in der Headline in Akzentfarbe gesetzt */
  accent: string;
  sub: string;
  art: 'cup' | 'bag' | 'beans' | 'calendar' | 'reel' | 'quiz' | 'boot';
}

export interface Idea {
  id: string;
  title: string;
  format: FormatKey;
  channels: ChannelKey[];
  round: number;
  slides?: number;
  status: 'idee' | 'arbeit' | 'board';
  motif: Motif;
  /** Antworten der KI auf die Vorschläge im Chat, der Reihe nach */
  rounds: Array<{ say: string; motif: Partial<Motif> }>;
}

export const IDEAS: Idea[] = [
  {
    id: 'frisch',
    title: 'Frisch heißt: vor 6 Tagen',
    format: 'bild',
    channels: ['ig', 'fb'],
    round: 3,
    status: 'board',
    motif: { theme: 'cream', kicker: 'Röstdatum', head: 'Frisch geröstet heißt: vor 6 Tagen.', accent: '6 Tagen', sub: 'Das Datum steht auf jeder Tüte. Nicht das Haltbarkeitsdatum, das Röstdatum.', art: 'bag' },
    rounds: [
      { say: 'Neue Runde: Die Headline steht jetzt als Frage, das Röstdatum auf der Tüte ist größer, damit man es im Feed sofort sieht.', motif: { head: 'Wann wurde dein Kaffee geröstet?', accent: 'geröstet', sub: 'Bei uns steht es vorne auf der Tüte. Meist vor 6 Tagen.' } },
      { say: 'Kürzer und direkter: zwei Zeilen Headline, die Subline nennt nur noch den Nutzen.', motif: { head: 'Röstdatum statt Ablaufdatum.', accent: 'Röstdatum', sub: 'Damit du weißt, wie frisch er wirklich ist.' } },
    ],
  },
  {
    id: 'advent',
    title: 'Adventskalender: 24 Röstungen',
    format: 'karussell',
    channels: ['ig', 'fb'],
    round: 2,
    slides: 6,
    status: 'arbeit',
    motif: { theme: 'night', kicker: 'Advent 2026', head: '24 Türchen. 24 Röstungen.', accent: '24 Röstungen', sub: 'Jeden Morgen eine andere Bohne. Wisch dich durch die ersten sechs.', art: 'calendar' },
    rounds: [
      { say: 'Ich habe die erste Slide auf ein Türchen-Motiv umgebaut und die Headline als Countdown formuliert. Die Slides 2 bis 6 zeigen je eine Röstung mit Herkunft.', motif: { head: 'Noch 13 Türchen bis Heiligabend.', accent: '13 Türchen', sub: 'Hinter jedem steckt eine andere Röstung. Hier sind die nächsten sechs.' } },
      { say: 'Warmer statt technisch: Die Headline spricht jetzt den Moment am Morgen an.', motif: { head: 'Jeden Morgen ein neues Türchen.', accent: 'neues Türchen', sub: '24 Röstungen aus 9 Ländern. Wisch weiter.' } },
    ],
  },
  {
    id: 'reel',
    title: 'Reel: Vom Sack in die Tüte',
    format: 'reel',
    channels: ['ig', 'fb'],
    round: 1,
    status: 'idee',
    motif: { theme: 'flare', kicker: 'Reel · 0:24', head: 'Vom Sack in die Tüte in 24 Sekunden.', accent: '24 Sekunden', sub: 'Rohkaffee, Trommel, Abkühlsieb, Etikett. Ohne Schnickschnack.', art: 'reel' },
    rounds: [
      { say: 'Für den Einstieg habe ich einen stärkeren Hook gesetzt: die ersten zwei Sekunden zeigen das Knacken in der Trommel, Text erst danach.', motif: { head: 'Hörst du das Knacken?', accent: 'Knacken', sub: 'Das ist der Moment, in dem die Bohne fertig wird.' } },
      { say: 'Untertitel sind jetzt kürzer, damit sie ohne Ton funktionieren.', motif: { head: 'Knack. Fertig geröstet.', accent: 'Knack.', sub: 'Vom Sack in die Tüte in 24 Sekunden.' } },
    ],
  },
  {
    id: 'buero',
    title: 'Bürokaffee: 3 Fragen',
    format: 'karussell',
    channels: ['li'],
    round: 2,
    slides: 4,
    status: 'arbeit',
    motif: { theme: 'mint', kicker: 'Für Büros', head: 'Wie viel Kaffee trinkt euer Büro?', accent: 'euer Büro', sub: 'Drei Fragen, und wir sagen euch, welche Menge im Abo passt.', art: 'quiz' },
    rounds: [
      { say: 'Für LinkedIn sachlicher: Die Headline nennt jetzt eine Zahl aus dem Alltag eines Büros.', motif: { head: '14 Leute, 3 Kilo im Monat.', accent: '3 Kilo', sub: 'So viel trinkt ein durchschnittliches Büro. Und eures?' } },
      { say: 'Ich habe den Call-to-Action auf die erste Slide gezogen, damit er auch ohne Wischen sichtbar ist.', motif: { head: 'Bürokaffee, der nicht ausgeht.', accent: 'nicht ausgeht', sub: 'Abo nach Verbrauch. Drei Fragen genügen.' } },
    ],
  },
  {
    id: 'nikolaus',
    title: 'Nikolaus: Stiefel voller Bohnen',
    format: 'bild',
    channels: ['ig', 'fb'],
    round: 2,
    status: 'board',
    motif: { theme: 'night', kicker: '6. Dezember', head: 'Stiefel geputzt? Bohnen gefunden.', accent: 'Bohnen', sub: 'Heute gibt es zu jeder Bestellung 100 g Weihnachtsröstung dazu.', art: 'boot' },
    rounds: [
      { say: 'Die Aktion steht jetzt in der Headline, damit man sie nicht erst in der Subline suchen muss.', motif: { head: '100 g gratis im Stiefel.', accent: 'gratis', sub: 'Nur heute, zu jeder Bestellung im Shop.' } },
      { say: 'Etwas verspielter, die Aktion bleibt in der Subline.', motif: { head: 'Der Nikolaus röstet mit.', accent: 'röstet mit', sub: 'Heute 100 g Weihnachtsröstung zu jeder Bestellung.' } },
    ],
  },
  {
    id: 'mythos',
    title: 'Mythos: Dunkel = mehr Koffein',
    format: 'karussell',
    channels: ['ig', 'li'],
    round: 1,
    slides: 5,
    status: 'idee',
    motif: { theme: 'cream', kicker: 'Mythos vs. Realität', head: 'Dunkel geröstet hat mehr Koffein?', accent: 'mehr Koffein', sub: 'Eher im Gegenteil. Wisch für die Auflösung.', art: 'beans' },
    rounds: [
      { say: 'Ich habe die Auflösung schon auf Slide 1 angedeutet, das hält die Neugier und spart einen Wisch.', motif: { head: 'Dunkler ist nicht stärker.', accent: 'nicht stärker', sub: 'Warum hell geröstet oft mehr Koffein hat.' } },
      { say: 'Als Frage an die Community formuliert, das bringt mehr Kommentare.', motif: { head: 'Hell oder dunkel: Was weckt dich?', accent: 'weckt dich', sub: 'Die Antwort überrascht die meisten.' } },
    ],
  },
];

/** Vorschläge im Chat des Ideenboards */
export const PROMPTS = ['Headline schärfer', 'Andere Variante', 'Fünf neue Ideen'];

/** Neue Ideen, die „Fünf neue Ideen“ aufs Board legt */
export const NEW_IDEAS: Array<Pick<Idea, 'title' | 'format' | 'channels'> & { motif: Motif }> = [
  { title: 'Silvester: Espresso um Mitternacht', format: 'bild', channels: ['ig'], motif: { theme: 'night', kicker: '31.12.', head: 'Um Mitternacht einen Espresso.', accent: 'Espresso', sub: 'Für alle, die bis zum Feuerwerk wach bleiben.', art: 'cup' } },
  { title: 'Gutschein in letzter Minute', format: 'bild', channels: ['ig', 'fb'], motif: { theme: 'flare', kicker: 'Last minute', head: 'Geschenk vergessen? Gutschein per Mail.', accent: 'per Mail', sub: 'In zwei Minuten im Postfach.', art: 'bag' } },
  { title: 'Röster stellt sich vor', format: 'reel', channels: ['ig', 'li'], motif: { theme: 'mint', kicker: 'Reel · 0:30', head: 'Wer röstet hier eigentlich?', accent: 'röstet', sub: 'Tom, seit 2014 an der Trommel.', art: 'reel' } },
  { title: 'Mahlgrad in 3 Bildern', format: 'karussell', channels: ['ig'], motif: { theme: 'cream', kicker: 'Wissen', head: 'Zu fein, zu grob, genau richtig.', accent: 'genau richtig', sub: 'Mahlgrad für Filter, French Press und Siebträger.', art: 'beans' } },
  { title: 'Jahresrückblick in Zahlen', format: 'karussell', channels: ['li', 'ig'], motif: { theme: 'night', kicker: '2026', head: '41 Tonnen. 9 Länder. Ein Röster.', accent: '41 Tonnen', sub: 'Unser Jahr in Zahlen.', art: 'calendar' } },
];

/* ---------- Posts-Board ---------- */

export interface Post {
  id: string;
  title: string;
  format: FormatKey;
  channels: ChannelKey[];
  meta: string;
  motif: Motif;
  col: 'arbeit' | 'bereit' | 'live';
  when?: string;
  views?: number;
  likes?: number;
  saved?: number;
}

export const POSTS: Post[] = [
  { id: 'p1', title: 'Mythos: Dunkel = mehr Koffein', format: 'karussell', channels: ['ig'], meta: '5 Slides · Runde 3', col: 'arbeit', motif: IDEAS[5].motif },
  { id: 'p2', title: 'Bürokaffee: 3 Fragen', format: 'karussell', channels: ['li'], meta: '4 Slides · Runde 2', col: 'arbeit', motif: IDEAS[3].motif },
  { id: 'p3', title: 'Adventskalender: 24 Röstungen', format: 'karussell', channels: ['ig', 'fb'], meta: '6 Slides · Runde 4', col: 'bereit', when: 'So, 20.12. · 09:00', motif: IDEAS[1].motif },
  { id: 'p4', title: 'Nikolaus: Stiefel voller Bohnen', format: 'bild', channels: ['ig', 'fb'], meta: 'Einzelbild', col: 'live', when: '06.12.', views: 1840, likes: 132, saved: 21, motif: IDEAS[4].motif },
  { id: 'p5', title: 'Frisch heißt: vor 6 Tagen', format: 'bild', channels: ['ig'], meta: 'Einzelbild', col: 'live', when: '03.12.', views: 960, likes: 58, saved: 34, motif: IDEAS[0].motif },
];

/* ---------- Kampagne ---------- */

export interface Ad {
  name: string;
  group: string;
  motif: Motif;
  spend: number;
  impr: number;
  clicks: number;
  visits: number;
  leads: number;
  live: boolean;
}

export const ADS: Ad[] = [
  { name: 'Röstdatum · Einzelbild', group: 'Kaffeetrinker 25–55, Umkreis 50 km', motif: IDEAS[0].motif, spend: 184.2, impr: 21840, clicks: 412, visits: 371, leads: 19, live: true },
  { name: 'Knack · Reel', group: 'Kaffeetrinker 25–55, Umkreis 50 km', motif: { ...IDEAS[2].motif, head: 'Knack. Fertig geröstet.', accent: 'Knack.' }, spend: 236.9, impr: 34120, clicks: 538, visits: 466, leads: 14, live: true },
  { name: 'Advent · Karussell', group: 'Shop-Besucher der letzten 30 Tage', motif: IDEAS[1].motif, spend: 98.4, impr: 8210, clicks: 301, visits: 276, leads: 22, live: true },
  { name: 'Mythos Koffein · Karussell', group: 'Interessen: Espresso, Barista', motif: IDEAS[5].motif, spend: 121.6, impr: 15300, clicks: 162, visits: 139, leads: 3, live: false },
];

/** Trichter der Probierpaket-Seite */
export const FUNNEL = [
  { label: 'Besucher', n: 1252 },
  { label: 'Quiz gestartet', n: 684 },
  { label: 'Ergebnis gesehen', n: 571 },
  { label: 'Formular angefangen', n: 133 },
  { label: 'Abgeschickt', n: 58 },
];

/** Besucher je Tag, 14 Tage, für den Verlauf */
export const DAILY = [62, 71, 58, 94, 88, 102, 76, 69, 121, 134, 98, 87, 110, 82];

/* ---------- Kanäle ---------- */

export interface ChannelPost {
  motif: Motif;
  format: FormatKey;
  views: number;
  likes: number;
  comments: number;
  when: string;
}

const P = (i: number) => IDEAS[i].motif;

export const CHANNEL_DATA: Record<'ig' | 'fb' | 'li', { handle: string; followers: number; delta: number; reach: number; posts: ChannelPost[] }> = {
  ig: {
    handle: '@roesterei.kornblume',
    followers: 4812,
    delta: 86,
    reach: 21430,
    posts: [
      { motif: P(4), format: 'bild', views: 1840, likes: 132, comments: 14, when: '06.12.' },
      { motif: P(0), format: 'bild', views: 960, likes: 58, comments: 6, when: '03.12.' },
      { motif: { ...P(2), head: 'Knack. Fertig geröstet.', accent: 'Knack.' }, format: 'reel', views: 6120, likes: 402, comments: 37, when: '29.11.' },
      { motif: P(5), format: 'karussell', views: 1310, likes: 96, comments: 22, when: '25.11.' },
      { motif: NEW_IDEAS[3].motif, format: 'karussell', views: 880, likes: 61, comments: 4, when: '21.11.' },
      { motif: NEW_IDEAS[2].motif, format: 'reel', views: 2950, likes: 188, comments: 19, when: '17.11.' },
    ],
  },
  fb: {
    handle: 'Rösterei Kornblume',
    followers: 2140,
    delta: 12,
    reach: 7360,
    posts: [
      { motif: P(4), format: 'bild', views: 1120, likes: 64, comments: 9, when: '06.12.' },
      { motif: { ...P(2), head: 'Knack. Fertig geröstet.', accent: 'Knack.' }, format: 'reel', views: 2480, likes: 97, comments: 11, when: '29.11.' },
      { motif: P(1), format: 'karussell', views: 740, likes: 31, comments: 3, when: '24.11.' },
      { motif: P(0), format: 'bild', views: 520, likes: 18, comments: 2, when: '20.11.' },
      { motif: NEW_IDEAS[1].motif, format: 'bild', views: 690, likes: 22, comments: 1, when: '15.11.' },
      { motif: NEW_IDEAS[0].motif, format: 'bild', views: 410, likes: 12, comments: 0, when: '10.11.' },
    ],
  },
  li: {
    handle: 'Rösterei Kornblume GmbH',
    followers: 612,
    delta: 31,
    reach: 3980,
    posts: [
      { motif: P(3), format: 'karussell', views: 1640, likes: 48, comments: 12, when: '04.12.' },
      { motif: NEW_IDEAS[4].motif, format: 'karussell', views: 920, likes: 27, comments: 5, when: '27.11.' },
      { motif: NEW_IDEAS[2].motif, format: 'reel', views: 1310, likes: 41, comments: 8, when: '19.11.' },
      { motif: P(5), format: 'karussell', views: 580, likes: 14, comments: 3, when: '12.11.' },
    ],
  },
};

/** Fremde Profile, die beobachtet werden (erfunden) */
export const WATCHED = [
  { name: 'Bohnenwerk Hamburg', handle: '@bohnenwerk', ch: 'ig' as ChannelKey, followers: 18200, perWeek: 4.5, avgLikes: 410, mix: { reel: 55, karussell: 30, bild: 15 }, note: 'Reels mit Röster-Gesicht laufen dreimal so gut wie Produktfotos.', top: { head: 'Unser Röster probiert eure Tassen.', accent: 'eure Tassen', theme: 'flare' as const, art: 'cup' as const } },
  { name: 'Kaffeekontor Nord', handle: '@kaffeekontor.nord', ch: 'ig' as ChannelKey, followers: 7400, perWeek: 2, avgLikes: 160, mix: { reel: 20, karussell: 50, bild: 30 }, note: 'Wissens-Karussells werden oft gespeichert, kaum kommentiert.', top: { head: '5 Fehler beim Siebträger.', accent: '5 Fehler', theme: 'cream' as const, art: 'beans' as const } },
  { name: 'Office Coffee Club', handle: 'Office Coffee Club', ch: 'li' as ChannelKey, followers: 3100, perWeek: 3, avgLikes: 54, mix: { reel: 10, karussell: 60, bild: 30 }, note: 'Posten jeden Dienstag eine Zahl aus Büros. Wird oft geteilt.', top: { head: 'Kaffee ist Benefit Nr. 2.', accent: 'Nr. 2', theme: 'mint' as const, art: 'quiz' as const } },
];

/* ---------- Briefaktion ---------- */

export const LETTERS = [
  { to: 'Frau Jana Petersen', firm: 'Steuerkanzlei Petersen & Rohde', street: 'Am Sande 12', city: '21335 Lüneburg', team: 9, salutation: 'Sehr geehrte Frau Petersen', slug: 'petersen-rohde', scanned: true },
  { to: 'Herrn Malte Hinrichs', firm: 'Hinrichs Architekten', street: 'Bardowicker Str. 4', city: '21335 Lüneburg', team: 14, salutation: 'Sehr geehrter Herr Hinrichs', slug: 'hinrichs-architekten', scanned: false },
  { to: 'Frau Aylin Kaya', firm: 'Zahnarztpraxis am Stint', street: 'Am Stintmarkt 7', city: '21335 Lüneburg', team: 6, salutation: 'Sehr geehrte Frau Kaya', slug: 'praxis-am-stint', scanned: true },
];

/* ---------- Helfer ---------- */

export const fmt = (n: number, d = 0) => n.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
export const eur = (n: number) => `${fmt(n, 2)} €`;
export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
