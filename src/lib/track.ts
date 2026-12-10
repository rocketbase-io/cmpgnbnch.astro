/**
 * Plausible-Ereignisse. Die Namen müssen im Plausible-Dashboard als Goal (Custom Event)
 * angelegt sein, sonst zählt Plausible sie zwar, zeigt sie aber nicht als Ziel.
 *
 * Trichter für die Abbruchquote:
 *   Beta: E-Mail (Hero) → Beta: Rolle → Beta: Tools → Beta: Kanäle → Beta: Zeitaufwand → Beta: Abgeschickt
 */
export type TrackEvent =
  | 'Beta: E-Mail'
  | 'Beta: Rolle'
  | 'Beta: Tools'
  | 'Beta: Kanäle'
  | 'Beta: Zeitaufwand'
  | 'Beta: Abgeschickt'
  | 'Beta: Termin'
  | 'Beta: Fehler'
  | 'Kontakt: Abgeschickt'
  | 'Demo'
  | '404';

const sent = new Set<string>();

export function track(event: TrackEvent, props: Record<string, string> = {}, onceKey?: string): void {
  if (onceKey) {
    if (sent.has(onceKey)) return;
    sent.add(onceKey);
  }
  window.plausible?.(event, { props });
}
