/** Navigation und Footer an einer Stelle. Neue Lösungen hier eintragen. */
export interface SolutionLink {
  href: string;
  title: string;
  text: string;
  /** Noch nicht gebaut: wird ausgegraut mit "bald" angezeigt */
  soon?: boolean;
}

export const solutions: SolutionLink[] = [
  {
    href: '/ideenboard/',
    title: 'Ideenboard',
    text: 'Posts, Reels und Karussells mit KI entwerfen und Runde für Runde verbessern',
  },
  {
    href: '/auswertung/',
    title: 'Auswertung',
    text: 'Vom ausgegebenen Euro bis zum Lead, je Kampagne und Anzeige',
  },
  {
    href: '/kanaele/',
    title: 'Kanäle',
    text: 'Instagram, Facebook und LinkedIn nebeneinander, plus fremde Profile im Blick',
  },
  { href: '/#brief', title: 'Briefaktionen', text: 'Persönliche Briefe mit Beispiel und QR-Code' },
  { href: '#', title: 'Funnel-Seiten', text: 'Landingpages und Quiz aus dem Kampagnen-Briefing', soon: true },
  { href: '#', title: 'Budgetplanung', text: 'Budget auf Monate und Kanäle verteilen', soon: true },
];

export const mainLinks = [
  { href: '/#tour', label: 'Produkt-Tour' },
  { href: '/#fahrplan', label: 'Fahrplan' },
];

export const footerColumns = [
  {
    title: 'Funktionen',
    links: solutions.filter((s) => !s.soon).map((s) => ({ href: s.href, label: s.title })),
  },
  {
    title: 'Produkt',
    links: [
      { href: '/#tour', label: 'Produkt-Tour' },
      { href: '/#fahrplan', label: 'Fahrplan' },
      { href: '/#warteliste', label: 'Warteliste' },
      { href: '/kontakt/', label: 'Kontakt' },
    ],
  },
  {
    title: 'Rechtliches',
    links: [
      { href: '/impressum/', label: 'Impressum' },
      { href: '/datenschutz/', label: 'Datenschutz' },
    ],
  },
];
