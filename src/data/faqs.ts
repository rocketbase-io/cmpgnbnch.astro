/**
 * Häufige Fragen. Eine Quelle für die Seiten (Faq.astro), das FAQ-Schema und /llms-full.txt,
 * damit die drei nicht auseinanderlaufen.
 */
export interface FaqItem {
  question: string;
  answer: string;
}

export const startFaqs: FaqItem[] = [
  {
    question: 'Für wen ist campaignbench gedacht?',
    answer: 'Für kleine und mittlere Unternehmen, die ihr Marketing selbst in der Hand behalten wollen, aber Unterstützung brauchen: bei Ideen, beim Gestalten und bei der Frage, was etwas gebracht hat. Typisch sind ein bis fünf Leute, die das neben dem Tagesgeschäft machen. Agenturen und Freiberufler, die solche Betriebe betreuen, können campaignbench genauso nutzen.',
  },
  {
    question: 'Schreibt die KI meine Posts allein?',
    answer: 'Sie macht Vorschläge, du entscheidest. Jede Änderung landet als neue Runde auf dem Ideenboard, die alte bleibt erhalten. Veröffentlicht wird nur, was du freigegeben und eingeplant hast.',
  },
  {
    question: 'Welche Kanäle werden unterstützt?',
    answer: 'Zum Start Instagram und Facebook über Meta sowie LinkedIn, dazu Briefaktionen mit QR-Code und eure eigene Website als Quelle für Besucher und Leads. TikTok und Google Ads stehen auf dem Fahrplan.',
  },
  {
    question: 'Was kostet campaignbench?',
    answer: 'Während der Beta nichts. Die Preise legen wir mit den ersten Teams fest; wer auf der Warteliste steht, erfährt sie zuerst.',
  },
  {
    question: 'Wo liegen unsere Daten?',
    answer: 'Auf Servern in Deutschland. Betreiber ist die rocketbase.io software productions GmbH aus Winsen (Luhe).',
  },
];

export const ideenFaqs: FaqItem[] = [
  {
    question: 'Woher kennt die KI unsere Marke?',
    answer: 'Aus dem Kontext, den ihr einmal hinterlegt: Tonfall, Farben, Schriften, Zielgruppen, Dinge, die nie gesagt werden sollen. Dazu kommen eure Bilder aus dem Bilderpool und Layouts, an die sich jedes Motiv hält.',
  },
  {
    question: 'Kann ich eigene Bilder und Videos verwenden?',
    answer: 'Ja. Fotos kommen in den Bilderpool, fertige Videos werden zur Reel-Karte, für die die KI Text und Untertitel schreibt.',
  },
  {
    question: 'Was passiert mit einer Idee, die mir gefällt?',
    answer: 'Ein Klick legt sie aufs Posts-Board. Dort gibst du sie frei, wählst Kanal und Termin, und sie geht zur geplanten Zeit raus.',
  },
];

export const auswertungFaqs: FaqItem[] = [
  {
    question: 'Woher kommen die Zahlen?',
    answer: 'Ausgaben, Impressionen und Klicks holt campaignbench aus dem Meta-Werbekonto. Besucher, Quiz-Starts und Leads kommen von eurer Website über ein kleines Skript ohne Cookies. Beides wird über die Kampagnen-Kennung in der URL zusammengeführt.',
  },
  {
    question: 'Brauche ich dafür das Meta-Pixel?',
    answer: 'Nein. Das Pixel hilft Meta beim Optimieren, für die Auswertung in campaignbench ist es nicht nötig.',
  },
  {
    question: 'Kann ich Anzeigen direkt pausieren?',
    answer: 'Ja, für verbundene Meta-Konten. Pausierte Anzeigen zählen in der Kampagnensumme weiter mit, damit die Kosten je Lead ehrlich bleiben.',
  },
];

export const kanaeleFaqs: FaqItem[] = [
  {
    question: 'Welche Konten kann ich verbinden?',
    answer: 'Instagram-Business- und Creator-Konten, Facebook-Seiten und LinkedIn-Unternehmensseiten. Private Profile lassen sich nicht verbinden.',
  },
  {
    question: 'Wie funktioniert das Beobachten fremder Profile?',
    answer: 'Ihr gebt den Link zu einem öffentlichen Profil ein. campaignbench liest einmal am Tag die öffentlich sichtbaren Posts mit Likes und Kommentaren. Nachrichten, Reichweite oder Werbeausgaben fremder Konten sieht niemand.',
  },
  {
    question: 'Ist das Beobachten schon fertig?',
    answer: 'Die eigenen Kanäle zuerst, das Beobachten folgt in der Beta. Wer auf der Warteliste ein Profil nennt, das er im Blick behalten will, hilft uns beim Testen.',
  },
];
