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
    answer: 'Auf Servern in Deutschland. Betreiber ist die rocketbase.io software productions GmbH aus der Metropolregion Hamburg.',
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

/** Fragen der Anwendungsseiten (Suchseiten), Schlüssel = Slug der Seite */
export const guideFaqs: Record<string, FaqItem[]> = {
  'social-media-posts-mit-ki': [
    {
      question: 'Reicht dafür nicht ChatGPT?',
      answer: 'Für einen einzelnen Text ja. Schwierig wird es beim zehnten Post: Ein Chat kennt eure Farben, euren Tonfall und die Posts der letzten Wochen nur, wenn ihr sie jedes Mal wieder hineinkopiert, und das fertige Bild müsst ihr trotzdem woanders bauen. In campaignbench liegt der Kontext fest, und aus jeder Idee wird gleich ein Motiv im richtigen Format.',
    },
    {
      question: 'Sehen die Posts dann aus wie von einer KI?',
      answer: 'Sie sehen aus wie eure Layouts, weil die KI nur feste Raster mit euren Farben, Schriften und Bildern füllt. Den Text bestimmt euer hinterlegter Tonfall, und was euch zu glatt klingt, schickt ihr mit einem Satz in die nächste Runde.',
    },
    {
      question: 'Kann ich eigene Fotos verwenden?',
      answer: 'Ja. Fotos kommen in den Bilderpool und werden verschlagwortet. Die KI greift bei neuen Ideen zuerst darauf zurück.',
    },
  ],
  'social-media-planen': [
    {
      question: 'Wie oft sollte ein kleiner Betrieb posten?',
      answer: 'Lieber zweimal pro Woche verlässlich als zehn Tage lang täglich und dann einen Monat gar nicht. Der Kalender zeigt euch die Lücken, bevor sie entstehen.',
    },
    {
      question: 'Brauche ich dafür die Meta Business Suite noch?',
      answer: 'Zum Planen und Veröffentlichen nicht. Für Nachrichten und Kommentare bleibt sie der richtige Ort, die beantwortet campaignbench nicht.',
    },
  ],
  'meta-anzeigen-auswerten': [
    {
      question: 'Was ist ein guter Preis pro Lead?',
      answer: 'Das hängt davon ab, was ein Kunde bei euch wert ist. Eine Anfrage für 15 € ist für ein Kaffee-Abo teuer und für eine Dachsanierung geschenkt. Wichtiger als ein Richtwert ist der Vergleich eurer eigenen Anzeigen untereinander.',
    },
    {
      question: 'Warum zeigt der Ads Manager andere Zahlen als meine Website?',
      answer: 'Meta zählt Klicks auf die Anzeige, eure Website zählt Menschen, die wirklich angekommen sind. Dazwischen gehen Leute verloren: abgebrochene Ladevorgänge, versehentliche Klicks, Vorschauen in der App. Zehn bis zwanzig Prozent Unterschied sind normal.',
    },
    {
      question: 'Funktioniert das ohne Cookie-Banner?',
      answer: 'Die Zählung auf eurer Website kommt ohne Cookies aus. Das Meta-Pixel braucht weiterhin eine Einwilligung, für die Auswertung in campaignbench ist es aber nicht nötig.',
    },
  ],
  'werbebrief-mit-qr-code': [
    {
      question: 'Darf ich Firmen einfach anschreiben?',
      answer: 'Briefwerbung an Unternehmen ist in Deutschland grundsätzlich zulässig, solange der Empfänger widersprechen kann. Deshalb steht in jedem Brief, woher die Adresse stammt und wohin eine kurze Nachricht genügt. Das ersetzt keine Rechtsberatung; im Zweifel fragt euren Datenschutzbeauftragten.',
    },
    {
      question: 'Wer druckt und verschickt die Briefe?',
      answer: 'LetterXpress. campaignbench übergibt die fertigen PDFs über eine Schnittstelle, dort werden sie gedruckt, kuvertiert, frankiert und der Post übergeben. Ihr gebt die Welle frei, zur Post müsst ihr nicht.',
    },
    {
      question: 'Was genau wird beim QR-Code erfasst?',
      answer: 'Der Zeitpunkt des Scans, wie lange jemand auf der Seite war und ob dort etwas angeklickt oder ein Termin gebucht wurde. Zugeordnet wird das über eine Kennung im Link, die zu genau einem Brief gehört. Cookies braucht es dafür nicht.',
    },
    {
      question: 'Wie viele Briefe sind sinnvoll?',
      answer: 'Fangt mit 30 bis 50 an, an Firmen, die ihr wirklich als Kunden wollt. Bei dieser Menge lohnt sich das persönliche Beispiel im Brief, und ihr könnt jedem Scan nachtelefonieren.',
    },
  ],
};
