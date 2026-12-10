/**
 * Fragen des Beta-Fragebogens. Frage- und Antworttexte reisen so mit ins CRM, wie sie hier
 * stehen; die IDs sind die Schlüssel für die Auswertung. IDs nur ändern, wenn alte Einträge
 * nicht mehr mit neuen verglichen werden sollen.
 *
 * Bei Mehrfachauswahl (`multi`) geht eine Antwort mit allen gewählten IDs (kommagetrennt)
 * und Texten ins CRM.
 */
export interface BetaOption {
  id: string;
  label: string;
  /** Blendet ein Freitextfeld ein, dessen Inhalt als `detail` mitgeht */
  freetext?: boolean;
}

export interface BetaQuestion {
  id: string;
  question: string;
  /** Kurzer Hinweis unter der Frage */
  hint?: string;
  /** Mehrere Antworten möglich, weiter mit „Weiter“ */
  multi?: boolean;
  options: BetaOption[];
}

export const BETA_FUNNEL = 'campaignbench-beta';

export const betaQuestions: BetaQuestion[] = [
  {
    id: 'rolle',
    question: 'Für wen machst du Marketing?',
    options: [
      { id: 'betrieb', label: 'Für unseren eigenen Betrieb' },
      { id: 'inhouse', label: 'Im Marketing-Team einer Firma' },
      { id: 'agentur', label: 'Als Agentur für Kunden' },
      { id: 'freelance', label: 'Freiberuflich für Kunden' },
      { id: 'anderes', label: 'Etwas anderes', freetext: true },
    ],
  },
  {
    id: 'tools',
    question: 'Womit arbeitest du heute?',
    hint: 'Alles anklicken, was ihr regelmäßig nutzt.',
    multi: true,
    options: [
      { id: 'canva', label: 'Canva' },
      { id: 'adobe', label: 'Adobe (Photoshop, Express)' },
      { id: 'ki-chat', label: 'ChatGPT, Claude oder Gemini' },
      { id: 'meta-suite', label: 'Meta Business Suite' },
      { id: 'planer', label: 'Hootsuite, Buffer oder Later' },
      { id: 'analytics', label: 'Google Analytics oder Matomo' },
      { id: 'sheets', label: 'Excel oder Google Sheets' },
      { id: 'boards', label: 'Notion, Trello oder Asana' },
      { id: 'crm', label: 'HubSpot oder ein anderes CRM' },
      { id: 'anderes', label: 'Etwas anderes', freetext: true },
    ],
  },
  {
    id: 'kanaele',
    question: 'Welche Kanäle bespielt ihr?',
    hint: 'Mehrere möglich.',
    multi: true,
    options: [
      { id: 'instagram', label: 'Instagram' },
      { id: 'facebook', label: 'Facebook' },
      { id: 'linkedin', label: 'LinkedIn' },
      { id: 'tiktok', label: 'TikTok' },
      { id: 'website', label: 'Website und Landingpages' },
      { id: 'newsletter', label: 'Newsletter' },
      { id: 'brief', label: 'Briefe und Mailings' },
      { id: 'google-ads', label: 'Google Ads' },
    ],
  },
  {
    id: 'zeit',
    question: 'Wie viel Zeit steckt ihr pro Woche ins Marketing?',
    hint: 'Posts, Anzeigen, Website, alles zusammen.',
    options: [
      { id: 'unter-2', label: 'Unter 2 Stunden' },
      { id: '2-5', label: '2 bis 5 Stunden' },
      { id: '5-10', label: '5 bis 10 Stunden' },
      { id: '10+', label: 'Mehr als 10 Stunden' },
      { id: 'unregelmaessig', label: 'Unregelmäßig, wenn Zeit ist' },
    ],
  },
];

/** Die letzte Frage steht neben den Kontaktdaten und ist reiner Freitext. */
export const betaWishQuestion = {
  id: 'wunsch',
  question: 'Was kostet dich im Marketing heute die meiste Zeit?',
};
