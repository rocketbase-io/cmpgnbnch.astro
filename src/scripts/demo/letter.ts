import rocketIcon from '@/assets/proof/rocketbase-icon.svg';
import martenFoto from '@/assets/proof/marten-priess.webp';
import { LETTERS, esc, type Letter } from './data';

/** Pseudo-QR aus dem Slug: sieht aus wie ein Code, ist aber keiner. */
function qr(seed: string): string {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const n = 21;
  const cells: string[] = [];
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (finder(x, y)) continue;
      h = Math.imul(h ^ (x * 31 + y), 16777619);
      if ((h >>> 28) & 1) cells.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
    }
  const f = (x: number, y: number) =>
    `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg viewBox="-1 -1 23 23" aria-hidden="true"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#17151a">${f(0, 0)}${f(n - 7, 0)}${f(0, n - 7)}${cells.join('')}</g></svg>`;
}

const STATUS: Record<Letter['status'], { label: string; cls: string }> = {
  termin: { label: 'Termin gebucht', cls: 'hot' },
  scan: { label: 'QR gescannt', cls: 'ok' },
  unterwegs: { label: 'unterwegs', cls: '' },
};

/** Der Auftrag an die KI. Jede Fassung schaltet auf einen anderen Einstieg je Empfänger. */
const AUFTRAG = [
  {
    label: 'Frage als Einstieg',
    text: 'Schreib Handwerks- und Baubetrieben aus der Region. Beginne mit einer Frage zu ihrem Angebotsalltag. Zeig je Firma ein Beispielangebot in ihrer Hausfarbe. Sachlich, Sie-Form, eine Seite.',
  },
  {
    label: 'Szene als Einstieg',
    text: 'Schreib Handwerks- und Baubetrieben aus der Region. Beginne mit einer Szene, die der Betrieb kennt. Zeig je Firma ein Beispielangebot in ihrer Hausfarbe. Sachlich, Sie-Form, eine Seite.',
  },
];

type Layout = 'beispiel' | 'zahlen' | 'kurz';
const LAYOUTS: Array<{ key: Layout; label: string; hint: string }> = [
  { key: 'beispiel', label: 'Mit Beispiel', hint: 'Bild des Beispiels, QR-Code, drei Punkte' },
  { key: 'zahlen', label: 'Mit Kennzahlen', hint: 'Vier Zahlen der Firma statt Bild' },
  { key: 'kurz', label: 'Kurzbrief', hint: 'Fünf Sätze und der QR-Code' },
];

/** Weitere Betriebe im Stapel, nur als Gewerk benannt. */
const REST = ['Dachdeckerei', 'Metallbau', 'Tischlerei', 'Sanitär und Heizung', 'Malerbetrieb'];
const TOTAL = 40;

/**
 * Briefaktion: oben, was hineingeht (Firmenliste, Auftrag, Layout), darunter der Stapel der
 * Briefe zum Durchblättern. Gelb markiert ist, was es nur in diesem einen Brief gibt.
 * Der Brief ist der echte von rocketbase.io, Empfänger und Verläufe sind erfunden.
 */
export function mountLetter(root: HTMLElement, opts: { compact?: boolean } = {}): void {
  const compact = !!opts.compact;
  let cur = 0;
  let auftrag = 0;
  let layout: Layout = 'beispiel';
  let marks = true;

  // Kleine Fassung für die Startseite: nur der Stapel, oben angeschnitten, zum Durchblättern.
  root.innerHTML = `<div class="lt ${compact ? 'lt-compact' : ''}">
    <div class="lt-in">
      <div class="lt-box">
        <span class="lt-step">1</span><b>Firmenliste</b>
        <p><strong>${TOTAL} Betriebe</strong> aus Handwerk und Bau, im Umkreis von 60 km.</p>
        <div class="lt-chips" data-chips></div>
      </div>
      <div class="lt-box">
        <span class="lt-step">2</span><b>Auftrag in einem Absatz</b>
        <div class="lt-presets" data-auftrag></div>
        <p class="lt-prompt" data-prompt></p>
      </div>
      <div class="lt-box">
        <span class="lt-step">3</span><b>Layout</b>
        <div class="lt-layouts" data-layouts></div>
      </div>
    </div>
    <div class="lt-out-head">
      <div><span class="ib-ai" aria-hidden="true">✦</span><b>${TOTAL} Briefe, jeder anders.</b> <span data-count></span></div>
      <label class="lt-toggle"><input type="checkbox" data-marks checked /> <mark>Gelb</mark> = steht nur in diesem Brief</label>
    </div>
    <div class="lt-work">
      <div class="lt-stack">
        <div class="lt-sheet s3" aria-hidden="true"></div>
        <div class="lt-sheet s2" aria-hidden="true"></div>
        <div class="lt-paper" data-paper></div>
        <div class="lt-nav"><button type="button" data-step="-1" aria-label="Vorheriger Brief">←</button><span data-pos></span><button type="button" data-step="1" aria-label="Nächster Brief">→</button></div>
      </div>
      <div class="lt-side">
        <div class="lt-stats"><div><b>${TOTAL}</b><small>Briefe raus</small></div><div><b>11</b><small>QR gescannt</small></div><div class="hot"><b>3</b><small>Termine</small></div></div>
        <div class="lt-track" data-track></div>
      </div>
    </div>
  </div>`;

  const q = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const chips = q('[data-chips]');
  const auftragEl = q('[data-auftrag]');
  const prompt = q('[data-prompt]');
  const layouts = q('[data-layouts]');
  const track = q('[data-track]');
  const paper = q('[data-paper]');
  const pos = q('[data-pos]');
  const count = q('[data-count]');

  /** Nur in diesem Brief: als Markierung, wenn der Schalter an ist. */
  const m = (html: string) => `<mark class="lt-m">${html}</mark>`;

  const example = (l: Letter) => {
    const qrBlock = `<div class="lt-qr">${m(qr(l.slug))}</div>`;
    const url = `<span class="lt-url">${m(`rocketbase.io/angebot/${esc(l.slug)}`)}</span>`;
    if (layout === 'kurz') {
      return `<div class="lt-ex lt-ex-kurz">${qrBlock}<div><b>Ihr Beispiel wartet hinter dem Code:</b> ${m(esc(l.offerTitle))}, in Ihren Farben.<br>${url}</div></div>`;
    }
    const visual =
      layout === 'zahlen'
        ? `<div class="lt-nums">${l.tiles.map(([n, t]) => `<span><b>${m(esc(n))}</b>${esc(t)}</span>`).join('')}</div>`
        : `<div class="lt-shot lt-mbox" aria-hidden="true">
          <span class="lt-shot-side"><i></i><i></i><i></i><i></i><i></i></span>
          <span class="lt-shot-main"><small>Ihr Angebot</small><b>${esc(l.offerTitle)}</b><em>${esc(l.offerFor)}</em>
            <span class="lt-shot-tiles">${l.tiles.map(([n, t]) => `<span><b>${esc(n)}</b>${esc(t)}</span>`).join('')}</span></span>
        </div>`;
    return `<div class="lt-ex">${visual}
      <div class="lt-pitch">${qrBlock}<ul>${l.checks.map((c, i) => `<li>${i === 0 ? m(esc(c)) : esc(c)}</li>`).join('')}</ul>
        <b>Angebote nach Ihrer Regel, Zusage per Klick.</b>${url}</div>
    </div>${layout === 'beispiel' ? '<p class="lt-cap">Ein Beispiel. Kunde, Inhalte und Preise sind erdacht.</p>' : ''}`;
  };

  const render = () => {
    const l = LETTERS[cur];
    chips.innerHTML =
      LETTERS.map((x, i) => `<button type="button" class="${i === cur ? 'on' : ''}" data-i="${i}" style="--c:${x.color}">${esc(x.firm)}</button>`).join('') +
      REST.map((n) => `<span>${esc(n)}</span>`).join('') +
      `<span class="more">+ ${TOTAL - LETTERS.length - REST.length} weitere</span>`;
    auftragEl.innerHTML = AUFTRAG.map((a, i) => `<button type="button" class="${i === auftrag ? 'on' : ''}" data-auftrag-i="${i}">${a.label}</button>`).join('');
    prompt.textContent = AUFTRAG[auftrag].text;
    layouts.innerHTML = LAYOUTS.map(
      (x) => `<button type="button" class="lt-lay lt-lay-${x.key} ${x.key === layout ? 'on' : ''}" data-layout="${x.key}" title="${x.hint}"><i aria-hidden="true"><u></u><u></u><u></u></i>${x.label}</button>`,
    ).join('');
    pos.textContent = `Brief ${cur + 1} von ${TOTAL}`;
    count.textContent = `Hier: ${l.firm}`;
    track.innerHTML = `<b>Was nach dem Einwurf passiert ist</b><span class="lt-st ${STATUS[l.status].cls}">${STATUS[l.status].label}</span><ol>${l.steps
      .map((s) => `<li class="${s.state} ${s.hot ? 'hot' : ''}"><small>${esc(s.when)}</small><span>${esc(s.label)}</span></li>`)
      .join('')}</ol>`;

    paper.style.setProperty('--c', l.color);
    paper.classList.toggle('marks', marks);
    paper.innerHTML = `<div class="lt-head"><img src="${rocketIcon.src}" alt="" width="34" height="34" /><div><b>RocketBase</b><small>Software für Betriebe, die nicht in Standardlösungen passen</small></div></div>
      <div class="lt-top">
        <div>
          <div class="lt-sender">RocketBase · Am Ortsfelde 24 · 21423 Winsen</div>
          <div class="lt-addr">${m(`${esc(l.to)}<br>${esc(l.firm)}<br>${esc(l.street)}<br>${esc(l.city)}`)}</div>
        </div>
        <div class="lt-contact"><img src="${martenFoto.src}" alt="" width="52" height="52" /><div><small>Ihr Ansprechpartner</small><b>Marten Prieß</b><span>Gründer · Konzept und Umsetzung</span></div></div>
      </div>
      <div class="lt-subj"><b>${m(esc(l.subject))}</b><small>24.11.2026</small></div>
      <p>${m(esc(l.salutation))},</p>
      <p class="lt-body">${m(esc(l.intro[auftrag]))}</p>
      ${layout === 'kurz' ? '' : `<p>${m(esc(l.anchor))}</p>`}
      ${example(l)}
      <p><b>${m(esc(l.ask.split('?')[0]))}?${esc(l.ask.slice(l.ask.indexOf('?') + 1))}</b></p>
      <p class="lt-sig">Freundliche Grüße<br><span>Marten Prieß</span></p>
      <p class="lt-foot">Ihre Adresse stammt aus öffentlich zugänglichen Quellen. Keine Post mehr? Kurze Nachricht an datenschutz@rocketbase.io genügt.</p>`;
  };

  const flip = () => {
    paper.classList.remove('flip');
    void paper.offsetWidth;
    paper.classList.add('flip');
  };

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const b = t.closest<HTMLButtonElement>('[data-i]');
    const st = t.closest<HTMLButtonElement>('[data-step]');
    const a = t.closest<HTMLButtonElement>('[data-auftrag-i]');
    const ly = t.closest<HTMLButtonElement>('[data-layout]');
    if (b) cur = Number(b.dataset.i);
    else if (st) cur = (cur + Number(st.dataset.step) + LETTERS.length) % LETTERS.length;
    else if (a) auftrag = Number(a.dataset.auftragI);
    else if (ly) layout = ly.dataset.layout as Layout;
    else return;
    render();
    flip();
  });
  q<HTMLInputElement>('[data-marks]').addEventListener('change', (e) => {
    marks = (e.target as HTMLInputElement).checked;
    paper.classList.toggle('marks', marks);
  });

  render();
}
