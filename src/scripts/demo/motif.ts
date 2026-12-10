import barista from '@/assets/demo/barista.webp';
import roester from '@/assets/demo/roester.webp';
import bohnen from '@/assets/demo/bohnen.webp';
import aufguss from '@/assets/demo/aufguss.webp';
import buero from '@/assets/demo/buero.webp';
import tasse from '@/assets/demo/tasse.webp';
import tuete from '@/assets/demo/tuete.webp';
import { esc, type FormatKey, type Motif, type PhotoKey } from './data';

/**
 * Stockfotos der Beispielmarke (Unsplash-Lizenz, Quellen in README „Fotos der Dummies“).
 * 800 × 1000 px, damit sie auch in der großen Vorschau scharf bleiben.
 */
export const PHOTOS: Record<PhotoKey, { src: string; alt: string }> = {
  barista: { src: barista.src, alt: 'Barista gießt Milch in eine Tasse' },
  roester: { src: roester.src, alt: 'Röster an der Röstmaschine' },
  bohnen: { src: bohnen.src, alt: 'Frisch geröstete Bohnen im Kühlsieb' },
  aufguss: { src: aufguss.src, alt: 'Kaffee wird in eine schwarze Tasse gegossen' },
  buero: { src: buero.src, alt: 'Zwei Kolleginnen mit Kaffee am Laptop' },
  tasse: { src: tasse.src, alt: 'Cappuccino mit Milchschaum-Muster auf einem Holztisch' },
  tuete: { src: tuete.src, alt: 'Offene Tüte mit gerösteten Bohnen in der Hand' },
};

/** Logo der Beispielmarke: Kornblume als Bildmarke, daneben die Wortmarke. */
export const LOGO_MARK = `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor">${[0, 45, 90, 135, 180, 225, 270, 315]
  .map((r) => `<path d="M12 12c-1.6-2.6-1.9-5.6 0-9 1.9 3.4 1.6 6.4 0 9z" transform="rotate(${r} 12 12)"/>`)
  .join('')}</g><circle cx="12" cy="12" r="2.3" fill="var(--kb-core, #f2b233)"/></svg>`;

export const logoHtml = (cls = '') =>
  `<span class="kb-logo ${cls}">${LOGO_MARK}<span><b>Kornblume</b><small>Rösterei</small></span></span>`;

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
 * Ein Post-Motiv als HTML. Drei Layouts, wie sie ein Betrieb wirklich postet:
 *   photo  Foto vollflächig, Text unten auf dunklem Verlauf
 *   split  Foto oben, Textfläche in Markenfarbe unten
 *   type   große Schrift auf Markenfarbe, Foto als runder Ausschnitt
 * `size` steuert nur die Schriftgröße, Breite und Seitenverhältnis kommen vom Container.
 * `brand` nimmt bei fremden Profilen das Logo der Beispielmarke weg.
 */
export function motifHtml(
  m: Motif,
  opts: { size?: 'xs' | 'sm' | 'md'; format?: FormatKey; slides?: number; brand?: boolean | string } = {},
): string {
  const { size = 'sm', format, slides, brand = true } = opts;
  const p = PHOTOS[m.photo];
  // Ohne loading="lazy" und decoding="async": Die Dummies bauen ihr HTML bei jedem Klick neu auf.
  // Die sieben Fotos liegen dann im Cache und stehen sofort da, statt kurz leer aufzublitzen.
  const img = `<img class="mot-img" src="${p.src}" alt="${size === 'xs' ? '' : esc(p.alt)}" />`;
  const dots =
    format === 'karussell' && slides
      ? `<span class="mot-dots">${Array.from({ length: Math.min(slides, 6) }, (_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</span>`
      : '';
  const play = format === 'reel' ? '<span class="mot-play" aria-hidden="true"></span>' : '';
  const logo = brand === true ? logoHtml('mot-logo') : brand ? `<span class="mot-logo mot-logo-text">${esc(brand)}</span>` : '';
  const text = `<span class="mot-k">${esc(m.kicker)}</span><strong class="mot-h">${headline(m)}</strong>${
    size === 'xs' || !m.sub ? '' : `<span class="mot-s">${esc(m.sub)}</span>`
  }`;
  return `<div class="mot mot-l-${m.layout} mot-${m.tone ?? 'blue'} mot-${size}${format === 'reel' ? ' is-reel' : ''}">
    ${m.layout === 'type' ? `<span class="mot-round">${img}</span>` : img}
    ${logo}
    <span class="mot-text">${text}</span>${dots}${play}
  </div>`;
}
