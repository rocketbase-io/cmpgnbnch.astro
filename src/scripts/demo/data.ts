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

export type PhotoKey = 'barista' | 'roester' | 'bohnen' | 'aufguss' | 'buero' | 'tasse' | 'tuete';

/**
 * Motiv eines Posts: ein Stockfoto der Beispielmarke, ein Layout und der Text.
 * Gezeichnet wird es in motif.ts.
 */
export interface Motif {
  layout: 'photo' | 'split' | 'type';
  photo: PhotoKey;
  /** Farbe der Textfläche bei split und type */
  tone?: 'blue' | 'cream' | 'night';
  kicker: string;
  head: string;
  /** Wird in der Headline in Akzentfarbe gesetzt */
  accent: string;
  sub: string;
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
    motif: { layout: 'split', photo: 'tuete', tone: 'cream', kicker: 'Röstdatum', head: 'Frisch geröstet heißt: vor 6 Tagen.', accent: '6 Tagen', sub: 'Das Datum steht vorn auf jeder Tüte.' },
    rounds: [
      { say: 'Neue Runde: Die Headline steht jetzt als Frage, und das Foto füllt das ganze Bild, damit man im Feed hängen bleibt.', motif: { layout: 'photo', head: 'Wann wurde dein Kaffee geröstet?', accent: 'geröstet', sub: 'Bei uns steht es vorn auf der Tüte. Meist vor 6 Tagen.' } },
      { say: 'Kürzer und direkter: zwei Zeilen Headline auf Kornblumenblau, das Foto nur noch als Ausschnitt.', motif: { layout: 'type', tone: 'blue', head: 'Röstdatum statt Ablaufdatum.', accent: 'Röstdatum', sub: 'Damit du weißt, wie frisch er wirklich ist.' } },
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
    motif: { layout: 'type', photo: 'aufguss', tone: 'night', kicker: 'Advent 2026', head: '24 Türchen. 24 Röstungen.', accent: '24 Röstungen', sub: 'Jeden Morgen eine andere Bohne. Wisch dich durch die ersten sechs.' },
    rounds: [
      { say: 'Ich habe die erste Slide auf das Foto vom Aufguss umgebaut und die Headline als Countdown formuliert. Die Slides 2 bis 6 zeigen je eine Röstung mit Herkunft.', motif: { layout: 'photo', head: 'Noch 13 Türchen bis Heiligabend.', accent: '13 Türchen', sub: 'Hinter jedem steckt eine andere Röstung.' } },
      { say: 'Wärmer statt technisch: Die Headline spricht jetzt den Moment am Morgen an, das Foto steht oben.', motif: { layout: 'split', tone: 'cream', head: 'Jeden Morgen ein neues Türchen.', accent: 'neues Türchen', sub: '24 Röstungen aus 9 Ländern. Wisch weiter.' } },
    ],
  },
  {
    id: 'reel',
    title: 'Reel: Vom Sack in die Tüte',
    format: 'reel',
    channels: ['ig', 'fb'],
    round: 1,
    status: 'idee',
    motif: { layout: 'photo', photo: 'roester', kicker: 'Reel · 0:24', head: 'Vom Sack in die Tüte in 24 Sekunden.', accent: '24 Sekunden', sub: 'Rohkaffee, Trommel, Kühlsieb, Etikett.' },
    rounds: [
      { say: 'Für den Einstieg habe ich einen stärkeren Hook gesetzt: Die ersten zwei Sekunden zeigen das Knacken in der Trommel, Text erst danach.', motif: { photo: 'bohnen', head: 'Hörst du das Knacken?', accent: 'Knacken', sub: 'Das ist der Moment, in dem die Bohne fertig wird.' } },
      { say: 'Untertitel sind jetzt kürzer, damit sie ohne Ton funktionieren.', motif: { photo: 'roester', head: 'Knack. Fertig geröstet.', accent: 'Knack.', sub: 'Vom Sack in die Tüte in 24 Sekunden.' } },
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
    motif: { layout: 'split', photo: 'buero', tone: 'blue', kicker: 'Für Büros', head: 'Wie viel Kaffee trinkt euer Büro?', accent: 'euer Büro', sub: 'Drei Fragen, dann wisst ihr, welche Menge im Abo passt.' },
    rounds: [
      { say: 'Für LinkedIn sachlicher: Die Headline nennt jetzt eine Zahl aus dem Alltag eines Büros.', motif: { layout: 'photo', head: '14 Leute, 3 Kilo im Monat.', accent: '3 Kilo', sub: 'So viel trinkt ein durchschnittliches Büro. Und eures?' } },
      { say: 'Ich habe den Aufruf auf die erste Slide gezogen, damit er auch ohne Wischen sichtbar ist.', motif: { layout: 'split', tone: 'cream', head: 'Bürokaffee, der nicht ausgeht.', accent: 'nicht ausgeht', sub: 'Abo nach Verbrauch. Drei Fragen genügen.' } },
    ],
  },
  {
    id: 'nikolaus',
    title: 'Nikolaus: 100 g gratis',
    format: 'bild',
    channels: ['ig', 'fb'],
    round: 2,
    status: 'board',
    motif: { layout: 'photo', photo: 'barista', kicker: '6. Dezember', head: 'Stiefel geputzt? Bohnen gefunden.', accent: 'Bohnen', sub: 'Heute 100 g Weihnachtsröstung zu jeder Bestellung.' },
    rounds: [
      { say: 'Die Aktion steht jetzt in der Headline, damit man sie nicht erst in der Subline suchen muss.', motif: { layout: 'type', tone: 'blue', head: '100 g gratis im Stiefel.', accent: 'gratis', sub: 'Nur heute, zu jeder Bestellung im Shop.' } },
      { say: 'Etwas verspielter, die Aktion bleibt in der Subline.', motif: { layout: 'split', tone: 'cream', head: 'Der Nikolaus röstet mit.', accent: 'röstet mit', sub: 'Heute 100 g Weihnachtsröstung zu jeder Bestellung.' } },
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
    motif: { layout: 'type', photo: 'tasse', tone: 'cream', kicker: 'Mythos vs. Realität', head: 'Dunkel geröstet hat mehr Koffein?', accent: 'mehr Koffein', sub: 'Eher im Gegenteil. Wisch für die Auflösung.' },
    rounds: [
      { say: 'Ich habe die Auflösung schon auf Slide 1 angedeutet, das hält die Neugier und spart einen Wisch.', motif: { layout: 'photo', head: 'Dunkler ist nicht stärker.', accent: 'nicht stärker', sub: 'Warum hell geröstet oft mehr Koffein hat.' } },
      { say: 'Als Frage an die Community formuliert, das bringt mehr Kommentare.', motif: { layout: 'split', head: 'Hell oder dunkel: Was weckt dich?', accent: 'weckt dich', sub: 'Die Antwort überrascht die meisten.' } },
    ],
  },
];

/** Vorschläge im Chat des Ideenboards */
export const PROMPTS = ['Headline schärfer', 'Andere Variante', 'Fünf neue Ideen'];

/** Neue Ideen, die „Fünf neue Ideen“ aufs Board legt */
export const NEW_IDEAS: Array<Pick<Idea, 'title' | 'format' | 'channels'> & { motif: Motif }> = [
  { title: 'Silvester: Espresso um Mitternacht', format: 'bild', channels: ['ig'], motif: { layout: 'photo', photo: 'tasse', kicker: '31.12.', head: 'Um Mitternacht einen Espresso.', accent: 'Espresso', sub: 'Für alle, die bis zum Feuerwerk wach bleiben.' } },
  { title: 'Gutschein in letzter Minute', format: 'bild', channels: ['ig', 'fb'], motif: { layout: 'type', photo: 'barista', tone: 'blue', kicker: 'Last minute', head: 'Geschenk vergessen? Gutschein per Mail.', accent: 'per Mail', sub: 'In zwei Minuten im Postfach.' } },
  { title: 'Röster stellt sich vor', format: 'reel', channels: ['ig', 'li'], motif: { layout: 'photo', photo: 'roester', kicker: 'Reel · 0:30', head: 'Wer röstet hier eigentlich?', accent: 'röstet', sub: 'Tom, seit 2014 an der Trommel.' } },
  { title: 'Mahlgrad in 3 Bildern', format: 'karussell', channels: ['ig'], motif: { layout: 'split', photo: 'aufguss', tone: 'cream', kicker: 'Wissen', head: 'Zu fein, zu grob, genau richtig.', accent: 'genau richtig', sub: 'Mahlgrad für Filter, French Press und Siebträger.' } },
  { title: 'Jahresrückblick in Zahlen', format: 'karussell', channels: ['li', 'ig'], motif: { layout: 'type', photo: 'roester', tone: 'night', kicker: '2026', head: '41 Tonnen. 9 Länder. Ein Röster.', accent: '41 Tonnen', sub: 'Unser Jahr in Zahlen.' } },
];

/* ---------- Neue Idee: Material und Prompt rein, drei Vorschläge raus ---------- */

export interface ComposePreset {
  id: string;
  label: string;
  /** Der Auftrag, wie ihn jemand eintippen würde */
  prompt: string;
  /** Welches Foto die KI dafür vorschlägt */
  photo: PhotoKey;
  /** Drei Vorschläge: gleiches Material, andere Idee und anderes Layout */
  variants: Array<{ name: string; why: string; motif: Omit<Motif, 'photo'> }>;
}

export const COMPOSE: ComposePreset[] = [
  {
    id: 'nikolaus',
    label: 'Nikolaus-Aktion',
    prompt: 'Am 6. Dezember gibt es zu jeder Bestellung 100 g Weihnachtsröstung gratis. Bitte ein Post für Instagram.',
    photo: 'barista',
    variants: [
      { name: 'Foto groß', why: 'Lena im Mittelpunkt, die Aktion als Zeile darunter. Wirkt persönlich.', motif: { layout: 'photo', kicker: '6. Dezember', head: 'Stiefel geputzt? Bohnen gefunden.', accent: 'Bohnen', sub: 'Heute 100 g Weihnachtsröstung zu jeder Bestellung.' } },
      { name: 'Angebot zuerst', why: 'Die Zahl springt ins Auge. Gut, wenn der Post als Anzeige läuft.', motif: { layout: 'type', tone: 'blue', kicker: 'Nur heute', head: '100 g gratis zum Nikolaus.', accent: '100 g gratis', sub: 'Zu jeder Bestellung im Shop, solange der Vorrat reicht.' } },
      { name: 'Ruhig', why: 'Foto oben, Text auf Creme. Passt in einen Feed mit vielen Produktbildern.', motif: { layout: 'split', tone: 'cream', kicker: 'Nikolaus', head: 'Der Nikolaus röstet mit.', accent: 'röstet mit', sub: 'Ein Tütchen Weihnachtsröstung liegt heute jeder Bestellung bei.' } },
    ],
  },
  {
    id: 'roester',
    label: 'Röster vorstellen',
    prompt: 'Stell unseren Röster Tom vor. Er ist seit 2014 dabei und röstet jede Charge von Hand.',
    photo: 'roester',
    variants: [
      { name: 'Foto groß', why: 'Tom an der Maschine, eine Frage als Einstieg. Eignet sich auch als Reel-Cover.', motif: { layout: 'photo', kicker: 'Hinter der Trommel', head: 'Wer röstet hier eigentlich?', accent: 'röstet', sub: 'Tom. Seit 2014, jede Charge von Hand.' } },
      { name: 'Zahl zuerst', why: 'Eine Zahl macht neugierig, das Foto bleibt als Ausschnitt.', motif: { layout: 'type', tone: 'night', kicker: 'Team', head: '11 Jahre an der Trommel.', accent: '11 Jahre', sub: 'Tom röstet bei uns jede Charge selbst.' } },
      { name: 'Zitat', why: 'Ein Satz von Tom auf Creme. Für LinkedIn die ruhigste Fassung.', motif: { layout: 'split', tone: 'cream', kicker: 'Tom, Röster', head: '„Ich höre, wann sie fertig ist.“', accent: 'höre', sub: 'Das Knacken der Bohne sagt mehr als jede Uhr.' } },
    ],
  },
  {
    id: 'buero',
    label: 'Bürokaffee-Abo',
    prompt: 'Wir wollen Büros in unserer Stadt für unser Kaffee-Abo gewinnen. Bitte ein Post für LinkedIn.',
    photo: 'buero',
    variants: [
      { name: 'Foto groß', why: 'Eine Szene aus dem Büro, die Zahl als Aufhänger.', motif: { layout: 'photo', kicker: 'Für Büros', head: '14 Leute, 3 Kilo im Monat.', accent: '3 Kilo', sub: 'So viel trinkt ein durchschnittliches Büro. Und eures?' } },
      { name: 'Frage', why: 'Lädt zum Kommentieren ein, das mag LinkedIn.', motif: { layout: 'split', tone: 'blue', kicker: 'Bürokaffee', head: 'Wer kauft bei euch den Kaffee?', accent: 'Wer', sub: 'Mit dem Abo niemand mehr. Er kommt, bevor er ausgeht.' } },
      { name: 'Angebot zuerst', why: 'Klarer Nutzen in zwei Zeilen, Foto klein.', motif: { layout: 'type', tone: 'cream', kicker: 'Abo für Büros', head: 'Bürokaffee, der nicht ausgeht.', accent: 'nicht ausgeht', sub: 'Menge nach Verbrauch. Drei Fragen genügen.' } },
    ],
  },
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
  { name: 'Knack · Reel', group: 'Kaffeetrinker 25–55, Umkreis 50 km', motif: { ...IDEAS[2].motif, photo: 'bohnen', head: 'Knack. Fertig geröstet.', accent: 'Knack.' }, spend: 236.9, impr: 34120, clicks: 538, visits: 466, leads: 14, live: true },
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
      { motif: { ...P(2), photo: 'bohnen', head: 'Knack. Fertig geröstet.', accent: 'Knack.' }, format: 'reel', views: 6120, likes: 402, comments: 37, when: '29.11.' },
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
      { motif: { ...P(2), photo: 'bohnen', head: 'Knack. Fertig geröstet.', accent: 'Knack.' }, format: 'reel', views: 2480, likes: 97, comments: 11, when: '29.11.' },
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

/** Fremde Profile, die beobachtet werden: erfunden und nur mit Buchstaben benannt. */
export const WATCHED: Array<{ name: string; handle: string; ch: ChannelKey; followers: number; perWeek: number; avgLikes: number; mix: { reel: number; karussell: number; bild: number }; note: string; top: Omit<Motif, 'kicker' | 'sub'> }> = [
  { name: 'Rösterei A', handle: '@roesterei-a', ch: 'ig', followers: 18200, perWeek: 4.5, avgLikes: 410, mix: { reel: 55, karussell: 30, bild: 15 }, note: 'Reels mit Röster-Gesicht laufen dreimal so gut wie Produktfotos.', top: { layout: 'photo', photo: 'roester', head: 'Unser Röster probiert eure Tassen.', accent: 'eure Tassen' } },
  { name: 'Rösterei B', handle: '@roesterei-b', ch: 'ig', followers: 7400, perWeek: 2, avgLikes: 160, mix: { reel: 20, karussell: 50, bild: 30 }, note: 'Wissens-Karussells werden oft gespeichert, kaum kommentiert.', top: { layout: 'split', photo: 'aufguss', tone: 'night', head: '5 Fehler beim Aufgießen.', accent: '5 Fehler' } },
  { name: 'Bürokaffee-Anbieter C', handle: 'Unternehmensseite', ch: 'li', followers: 3100, perWeek: 3, avgLikes: 54, mix: { reel: 10, karussell: 60, bild: 30 }, note: 'Posten jeden Dienstag eine Zahl aus Büros. Wird oft geteilt.', top: { layout: 'type', photo: 'buero', tone: 'night', head: 'Kaffee ist Benefit Nr. 2.', accent: 'Nr. 2' } },
];

/* ---------- Briefaktion ----------
   Der Brief ist der echte von rocketbase.io (Welle „Beispielangebot“). Empfänger, Anschriften
   und Verläufe sind erfunden und tragen bewusst Muster-Namen, damit keine echte Firma gemeint sein kann. */

export interface LetterStep {
  when: string;
  label: string;
  /** done = erledigt, next = steht aus */
  state: 'done' | 'next';
  /** Hebt den Schritt hervor (Scan, Termin) */
  hot?: boolean;
}

export interface Letter {
  to: string;
  firm: string;
  street: string;
  city: string;
  salutation: string;
  slug: string;
  /** Hausfarbe des Empfängers: das Beispielangebot im Brief ist darin eingefärbt */
  color: string;
  subject: string;
  /** Zwei Fassungen des Einstiegs, „Text anders formulieren“ schaltet um */
  intro: [string, string];
  anchor: string;
  offerTitle: string;
  offerFor: string;
  tiles: Array<[string, string]>;
  checks: string[];
  ask: string;
  status: 'termin' | 'scan' | 'unterwegs';
  steps: LetterStep[];
}

export const LETTERS: Letter[] = [
  {
    to: 'Herrn Max Mustermann',
    firm: 'Kanaltechnik Muster GmbH',
    street: 'Musterstraße 14',
    city: '20000 Musterstadt',
    salutation: 'Sehr geehrter Herr Mustermann',
    slug: 'kanaltechnik-muster',
    color: '#c8102e',
    subject: 'Beispielangebot: Kamera-Inspektion in Ihren Farben',
    intro: [
      'wie oft schreiben Sie ein Angebot neu, weil die Verwaltung eine andere Variante möchte? Wir sind rocketbase aus der Metropolregion Hamburg, ein kleines IT-Team, das Abläufe in Betrieben automatisiert, meist zuerst das Angebot. Ich habe ein Beispiel gebaut: ein Angebot von Kanaltechnik Muster an eine Hausverwaltung für 186 m Grundleitung, in Ihren Farben.',
      'eine Hausverwaltung fragt nach einer Kamerabefahrung, zwei Tage später möchte sie doch das Sanierungskonzept dazu. Schreiben Sie das Angebot dann neu? Wir sind rocketbase, ein kleines IT-Team aus der Metropolregion Hamburg. Ich habe für Kanaltechnik Muster ein Beispiel gebaut, bei dem die Verwaltung die Variante selbst anklickt: 186 m Grundleitung, in Ihren Farben.',
    ],
    anchor: 'Kanaltechnik Muster reinigt, befährt und saniert Kanäle und Grundleitungen. Vermutlich wird jede Rückfrage der Verwaltung, ob das Protokoll reicht oder ein Sanierungskonzept dazukommt, ein neues PDF. Aus dem Tiefbau komme ich nicht, denke mich aber gern in solche Abläufe ein und automatisiere, was Zeit kostet.',
    offerTitle: 'TV-Inspektion Wohnanlage Musterhof',
    offerFor: 'für eine Hausverwaltung',
    tiles: [['25', 'Jahre Tiefbau'], ['50', 'Kollegen'], ['24 h', 'Notdienst'], ['DN 2000', 'max. Nennweite']],
    checks: ['Bericht mit oder ohne Sanierungskonzept? Die Verwaltung klickt', 'Meter mal Satz: Der Preis folgt direkt aus dem Bestandsplan', 'Deckungsbeitrag je Baustein steht fest, bevor es rausgeht'],
    ask: 'Haben Sie 30 Minuten, um mir zu zeigen, wie Sie heute eine Kamerabefahrung kalkulieren? Und ich kann Ihnen sofort zeigen, was möglich ist.',
    status: 'termin',
    steps: [
      { when: 'Mo, 24.11.', label: 'Freigegeben, PDF an LetterXpress übergeben', state: 'done' },
      { when: 'Di, 25.11.', label: 'Gedruckt und der Post übergeben', state: 'done' },
      { when: 'Fr, 28.11. · 09:14', label: 'QR-Code gescannt', state: 'done', hot: true },
      { when: '2:40 min', label: 'Beispielangebot geöffnet, Variante gewechselt', state: 'done' },
      { when: 'Fr, 28.11. · 09:21', label: 'Termin gebucht für Di, 02.12.', state: 'done', hot: true },
    ],
  },
  {
    to: 'Frau Erika Musterfrau',
    firm: 'Gerüstbau Beispiel GmbH',
    street: 'Beispielweg 8',
    city: '21000 Beispielstadt',
    salutation: 'Sehr geehrte Frau Musterfrau',
    slug: 'geruestbau-beispiel',
    color: '#1f6f43',
    subject: 'Beispielangebot: Fassadengerüst in Ihren Farben',
    intro: [
      'wie oft rechnen Sie ein Gerüst neu, weil sich die Standzeit ändert? Wir sind rocketbase aus der Metropolregion Hamburg, ein kleines IT-Team, das Abläufe in Betrieben automatisiert, meist zuerst das Angebot. Ich habe ein Beispiel gebaut: ein Angebot von Gerüstbau Beispiel für 420 m² Fassadengerüst, in Ihren Farben.',
      'der Maler braucht das Gerüst zwei Wochen länger, und Ihr Angebot ist wieder Makulatur. Kommt Ihnen das bekannt vor? Wir sind rocketbase, ein kleines IT-Team aus der Metropolregion Hamburg. Ich habe für Gerüstbau Beispiel ein Beispiel gebaut, in dem der Kunde die Standzeit selbst wählt: 420 m² Fassade, in Ihren Farben.',
    ],
    anchor: 'Gerüstbau Beispiel stellt Fassaden-, Dach- und Sondergerüste. Vermutlich hängt an jeder Verlängerung ein Anruf, eine neue Rechnung im Kopf und ein neues PDF. Vom Gerüstbau verstehe ich wenig, von Abläufen, die sich wiederholen, umso mehr.',
    offerTitle: 'Fassadengerüst Musterstraße 12',
    offerFor: 'für einen Malerbetrieb',
    tiles: [['420 m²', 'Gerüstfläche'], ['8', 'Wochen Standzeit'], ['2', 'Tage Aufbau'], ['LK 3', 'Lastklasse']],
    checks: ['Standzeit 6, 8 oder 10 Wochen? Der Kunde wählt selbst', 'Quadratmeter mal Satz: Der Preis folgt aus dem Aufmaß', 'Deckungsbeitrag je Position steht fest, bevor es rausgeht'],
    ask: 'Haben Sie 30 Minuten, um mir zu zeigen, wie Sie heute eine Standzeit kalkulieren? Und ich kann Ihnen sofort zeigen, was möglich ist.',
    status: 'scan',
    steps: [
      { when: 'Mo, 24.11.', label: 'Freigegeben, PDF an LetterXpress übergeben', state: 'done' },
      { when: 'Di, 25.11.', label: 'Gedruckt und der Post übergeben', state: 'done' },
      { when: 'Mo, 01.12. · 16:48', label: 'QR-Code gescannt', state: 'done', hot: true },
      { when: '0:55 min', label: 'Beispielangebot geöffnet', state: 'done' },
      { when: 'offen', label: 'Noch kein Termin. Guter Moment für einen Anruf.', state: 'next' },
    ],
  },
  {
    to: 'Herrn Jan Beispiel',
    firm: 'Elektro Muster GmbH',
    street: 'Am Musterplatz 22',
    city: '22000 Musterhausen',
    salutation: 'Sehr geehrter Herr Beispiel',
    slug: 'elektro-muster',
    color: '#0b5cab',
    subject: 'Beispielangebot: Ladeinfrastruktur in Ihren Farben',
    intro: [
      'wie oft schreiben Sie ein Angebot für Wallboxen neu, weil die Eigentümer doch Lastmanagement wollen? Wir sind rocketbase aus der Metropolregion Hamburg, ein kleines IT-Team, das Abläufe in Betrieben automatisiert, meist zuerst das Angebot. Ich habe ein Beispiel gebaut: ein Angebot von Elektro Muster für 12 Stellplätze in einer Tiefgarage, in Ihren Farben.',
      'zwölf Stellplätze, drei Eigentümer, vier Meinungen zum Lastmanagement. Wie viele Fassungen Ihres Angebots entstehen dabei? Wir sind rocketbase, ein kleines IT-Team aus der Metropolregion Hamburg. Ich habe für Elektro Muster ein Beispiel gebaut, in dem die Eigentümer die Ausstattung selbst anklicken, in Ihren Farben.',
    ],
    anchor: 'Elektro Muster plant und installiert Ladeinfrastruktur für Wohnanlagen. Vermutlich wird aus jeder Eigentümerversammlung eine neue Variante. Elektriker bin ich nicht, aber wiederkehrende Rechnerei nehme ich Betrieben gern ab.',
    offerTitle: 'Ladeinfrastruktur Tiefgarage Musterplatz',
    offerFor: 'für eine Eigentümergemeinschaft',
    tiles: [['12', 'Stellplätze'], ['11 kW', 'je Wallbox'], ['3', 'Bauabschnitte'], ['KfW', 'förderfähig']],
    checks: ['Mit oder ohne Lastmanagement? Die Eigentümer klicken', 'Stellplätze mal Satz: Der Preis folgt aus dem Plan', 'Deckungsbeitrag je Baustein steht fest, bevor es rausgeht'],
    ask: 'Haben Sie 30 Minuten, um mir zu zeigen, wie Sie heute eine Tiefgarage kalkulieren? Und ich kann Ihnen sofort zeigen, was möglich ist.',
    status: 'unterwegs',
    steps: [
      { when: 'Do, 04.12.', label: 'Freigegeben, PDF an LetterXpress übergeben', state: 'done' },
      { when: 'Fr, 05.12.', label: 'Gedruckt und der Post übergeben', state: 'done' },
      { when: 'offen', label: 'Noch nicht gescannt', state: 'next' },
    ],
  },
];

/* ---------- Helfer ---------- */

export const fmt = (n: number, d = 0) => n.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
export const eur = (n: number) => `${fmt(n, 2)} €`;
export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
