import { LETTERS, esc } from './data';

/** Pseudo-QR aus dem Slug: sieht aus wie ein Code, ist aber keiner. */
function qr(seed: string): string {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const n = 21;
  const cells: string[] = [];
  const finder = (x: number, y: number) =>
    (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (finder(x, y)) continue;
      h = Math.imul(h ^ (x * 31 + y), 16777619);
      if ((h >>> 28) & 1) cells.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
    }
  const f = (x: number, y: number) =>
    `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg viewBox="-1 -1 23 23" aria-hidden="true"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#15132a">${f(0, 0)}${f(n - 7, 0)}${f(0, n - 7)}${cells.join('')}</g></svg>`;
}

const VARIANTS = [
  (l: (typeof LETTERS)[number]) =>
    `wie viel Kaffee trinkt ein Büro mit ${l.team} Leuten im Monat? Bei den meisten unserer Firmenkunden sind es zwischen zwei und vier Kilo. Wir sind eine kleine Rösterei aus Lüneburg und haben ausgerechnet, was ${esc(l.firm)} im Abo bräuchte.`,
  (l: (typeof LETTERS)[number]) =>
    `bei ${esc(l.firm)} arbeiten ${l.team} Leute, und vermutlich steht in der Küche eine Kaffeemaschine, die öfter leer ist als voll. Wir rösten in Lüneburg und liefern Bürokaffee im Abo, passend zur Menge, die ihr wirklich trinkt.`,
];

/** Briefaktion: Empfänger links, persönlicher Brief rechts, mit Beispielseite und QR-Code. */
export function mountLetter(root: HTMLElement): void {
  let cur = 0;
  let variant = 0;

  root.innerHTML = `<div class="lt">
    <div class="lt-side">
      <div class="lt-stats"><div><b>40</b><small>Briefe raus</small></div><div><b>11</b><small>QR gescannt</small></div><div class="hot"><b>3</b><small>Termine</small></div></div>
      <div class="lt-list" data-list></div>
      <button type="button" class="lt-redo" data-redo>✦ Text anders formulieren</button>
    </div>
    <div class="lt-paper" data-paper></div>
  </div>`;
  const list = root.querySelector<HTMLElement>('[data-list]')!;
  const paper = root.querySelector<HTMLElement>('[data-paper]')!;

  const render = () => {
    list.innerHTML = LETTERS.map(
      (l, i) => `<button type="button" class="lt-to ${i === cur ? 'on' : ''}" data-i="${i}"><b>${esc(l.firm)}</b><small>${esc(l.to)}</small><span class="${l.scanned ? 'ok' : ''}">${l.scanned ? 'QR gescannt' : 'noch nicht'}</span></button>`,
    ).join('');
    const l = LETTERS[cur];
    paper.innerHTML = `<div class="lt-sender">Rösterei Kornblume · Am Hafen 3 · 21335 Lüneburg</div>
      <div class="lt-addr">${esc(l.to)}<br>${esc(l.firm)}<br>${esc(l.street)}<br>${esc(l.city)}</div>
      <div class="lt-subj"><b>Bürokaffee für ${l.team} Leute, durchgerechnet</b><small>Lüneburg, 10.12.2026</small></div>
      <p>${esc(l.salutation)},</p>
      <p class="lt-body" data-body>${VARIANTS[variant](l)}</p>
      <div class="lt-ex">
        <div class="lt-shot"><span class="lt-shot-bar"></span><b>Bürokaffee für ${esc(l.firm)}</b><span class="lt-shot-row"><i></i><i></i><i></i></span><span class="lt-shot-price">${Math.round(l.team * 0.24 * 10) / 10} kg im Monat</span></div>
        <div class="lt-qr">${qr(l.slug)}<small>kornblume.de/buero/<br><b>${esc(l.slug)}</b></small></div>
      </div>
      <p><b>Darf ich Ihnen nächste Woche eine Probe vorbeibringen?</b></p>
      <p class="lt-sig">Freundliche Grüße<br><span>Tom Albers</span></p>`;
  };

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const b = t.closest<HTMLButtonElement>('[data-i]');
    if (b) {
      cur = Number(b.dataset.i);
      render();
      return;
    }
    if (t.closest('[data-redo]')) {
      variant = (variant + 1) % VARIANTS.length;
      render();
      paper.querySelector('[data-body]')?.classList.add('fresh');
    }
  });

  render();
}
