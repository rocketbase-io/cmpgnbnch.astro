import { esc, type FormatKey, type Motif } from './data';

/** Kleine Illustrationen für die Motive, alle im selben 80×80-Raster. */
const ART: Record<Motif['art'], string> = {
  cup: `<ellipse cx="40" cy="66" rx="26" ry="5" fill="currentColor" opacity=".15"/><path d="M18 34h36v16a16 16 0 01-16 16h-4a16 16 0 01-16-16z" fill="var(--a1)"/><path d="M54 38h4a7 7 0 010 14h-4" fill="none" stroke="var(--a1)" stroke-width="4"/><path d="M28 14c-3 5 3 7 0 12M38 10c-3 5 3 7 0 12M48 14c-3 5 3 7 0 12" fill="none" stroke="var(--a2)" stroke-width="2.6" stroke-linecap="round"/>`,
  bag: `<ellipse cx="40" cy="70" rx="24" ry="4" fill="currentColor" opacity=".15"/><path d="M22 22h36l4 46H18z" fill="var(--a1)"/><path d="M22 22l6-8h24l6 8" fill="var(--a2)"/><rect x="28" y="36" width="24" height="18" rx="3" fill="var(--paper)"/><path d="M32 43h16M32 48h10" stroke="var(--a1)" stroke-width="2" stroke-linecap="round"/>`,
  beans: `<g fill="var(--a1)"><ellipse cx="28" cy="34" rx="10" ry="14" transform="rotate(-25 28 34)"/><ellipse cx="52" cy="30" rx="10" ry="14" transform="rotate(20 52 30)"/><ellipse cx="40" cy="58" rx="10" ry="14" transform="rotate(70 40 58)"/></g><g fill="none" stroke="var(--a2)" stroke-width="2.4" stroke-linecap="round"><path d="M24 24c6 6 2 14 8 20"/><path d="M56 20c-6 6-1 14-8 20"/><path d="M28 62c8-2 14 4 24-6"/></g>`,
  calendar: `<rect x="14" y="18" width="52" height="50" rx="6" fill="var(--a1)"/><rect x="14" y="18" width="52" height="12" rx="6" fill="var(--a2)"/><g fill="var(--paper)" opacity=".9"><rect x="20" y="36" width="10" height="9" rx="2"/><rect x="35" y="36" width="10" height="9" rx="2"/><rect x="50" y="36" width="10" height="9" rx="2"/><rect x="20" y="51" width="10" height="9" rx="2"/><rect x="35" y="51" width="10" height="9" rx="2" fill="var(--a2)"/><rect x="50" y="51" width="10" height="9" rx="2"/></g><path d="M26 12v10M54 12v10" stroke="var(--a2)" stroke-width="4" stroke-linecap="round"/>`,
  reel: `<rect x="20" y="10" width="40" height="62" rx="8" fill="var(--a1)"/><circle cx="40" cy="41" r="12" fill="var(--paper)" opacity=".95"/><path d="M36 35l10 6-10 6z" fill="var(--a2)"/><rect x="28" y="62" width="24" height="3" rx="1.5" fill="var(--paper)" opacity=".6"/>`,
  quiz: `<rect x="12" y="16" width="56" height="14" rx="7" fill="var(--a1)"/><rect x="12" y="34" width="56" height="14" rx="7" fill="var(--a2)"/><rect x="12" y="52" width="56" height="14" rx="7" fill="var(--a1)" opacity=".55"/><circle cx="20" cy="41" r="3.4" fill="var(--paper)"/><circle cx="20" cy="23" r="3.4" fill="var(--paper)" opacity=".7"/><circle cx="20" cy="59" r="3.4" fill="var(--paper)" opacity=".7"/>`,
  boot: `<ellipse cx="40" cy="72" rx="26" ry="4" fill="currentColor" opacity=".15"/><path d="M30 12h20v34l12 8a8 8 0 01-4 14H22a4 4 0 01-4-4V46l12-4z" fill="var(--a2)"/><rect x="28" y="8" width="24" height="10" rx="4" fill="var(--paper)"/><g fill="var(--a1)"><ellipse cx="34" cy="10" rx="3.4" ry="4.6"/><ellipse cx="42" cy="8" rx="3.4" ry="4.6"/><ellipse cx="48" cy="11" rx="3.4" ry="4.6"/></g>`,
};

const FORMAT_ICON: Record<FormatKey, string> = {
  bild: '<rect x="2" y="2" width="12" height="12" rx="2"/><path d="M2 11l4-4 3 3 2-2 3 3"/>',
  karussell: '<rect x="4" y="2" width="9" height="12" rx="1.5"/><path d="M2 4v8M15 4v8"/>',
  reel: '<rect x="2" y="2" width="12" height="12" rx="2"/><path d="M2 6h12M6 2l2 4M10 2l2 4"/>',
};

export const formatIcon = (f: FormatKey) =>
  `<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${FORMAT_ICON[f]}</svg>`;

/** Headline mit Akzentwort */
const headline = (m: Motif) => {
  const h = esc(m.head);
  const a = esc(m.accent);
  return a && h.includes(a) ? h.replace(a, `<em>${a}</em>`) : h;
};

/**
 * Ein Post-Motiv als HTML. `size` steuert nur die Schriftgröße über eine Klasse,
 * Breite und Seitenverhältnis kommen vom Container.
 */
export function motifHtml(m: Motif, opts: { size?: 'xs' | 'sm' | 'md'; format?: FormatKey; slides?: number } = {}): string {
  const { size = 'sm', format, slides } = opts;
  const dots =
    format === 'karussell' && slides
      ? `<span class="mot-dots">${Array.from({ length: Math.min(slides, 6) }, (_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</span>`
      : '';
  const play = format === 'reel' ? '<span class="mot-play" aria-hidden="true"></span>' : '';
  return `<div class="mot mot-${m.theme} mot-${size}${format === 'reel' ? ' is-reel' : ''}">
    <span class="mot-k">${esc(m.kicker)}</span>
    <strong class="mot-h">${headline(m)}</strong>
    ${size === 'xs' ? '' : `<span class="mot-s">${esc(m.sub)}</span>`}
    <svg class="mot-art" viewBox="0 0 80 80" aria-hidden="true">${ART[m.art]}</svg>
    <span class="mot-f">kornblume.de</span>${dots}${play}
  </div>`;
}
