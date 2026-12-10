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

/**
 * Briefaktion: links Empfänger und Verlauf (LetterXpress, Scan, Termin), rechts der Brief.
 * Der Brief ist der echte von rocketbase.io, Empfänger und Verläufe sind erfunden.
 */
export function mountLetter(root: HTMLElement): void {
  let cur = 0;
  const variant = LETTERS.map(() => 0);

  root.innerHTML = `<div class="lt">
    <div class="lt-side">
      <div class="lt-stats"><div><b>40</b><small>Briefe raus</small></div><div><b>11</b><small>QR gescannt</small></div><div class="hot"><b>3</b><small>Termine</small></div></div>
      <div class="lt-list" data-list></div>
      <div class="lt-track" data-track></div>
      <button type="button" class="lt-redo" data-redo>✦ Einstieg anders formulieren</button>
    </div>
    <div class="lt-paper" data-paper></div>
  </div>`;
  const list = root.querySelector<HTMLElement>('[data-list]')!;
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const paper = root.querySelector<HTMLElement>('[data-paper]')!;

  const render = () => {
    list.innerHTML = LETTERS.map(
      (l, i) =>
        `<button type="button" class="lt-to ${i === cur ? 'on' : ''}" data-i="${i}" style="--c:${l.color}"><b>${esc(l.firm)}</b><small>${esc(l.to)}</small><span class="${STATUS[l.status].cls}">${STATUS[l.status].label}</span></button>`,
    ).join('');
    const l = LETTERS[cur];
    track.innerHTML = `<b>Verlauf</b><ol>${l.steps
      .map((s) => `<li class="${s.state} ${s.hot ? 'hot' : ''}"><small>${esc(s.when)}</small><span>${esc(s.label)}</span></li>`)
      .join('')}</ol>`;
    paper.style.setProperty('--c', l.color);
    paper.innerHTML = `<div class="lt-head"><img src="${rocketIcon.src}" alt="" width="34" height="34" /><div><b>RocketBase</b><small>Software für Betriebe, die nicht in Standardlösungen passen</small></div></div>
      <div class="lt-top">
        <div>
          <div class="lt-sender">RocketBase · Am Ortsfelde 24 · 21423 Winsen</div>
          <div class="lt-addr">${esc(l.to)}<br>${esc(l.firm)}<br>${esc(l.street)}<br>${esc(l.city)}</div>
        </div>
        <div class="lt-contact"><img src="${martenFoto.src}" alt="" width="52" height="52" /><div><small>Ihr Ansprechpartner</small><b>Marten Prieß</b><span>Gründer · Konzept und Umsetzung</span></div></div>
      </div>
      <div class="lt-subj"><b>${esc(l.subject)}</b><small>24.11.2026</small></div>
      <p>${esc(l.salutation)},</p>
      <p class="lt-body" data-body>${esc(l.intro[variant[cur]])}</p>
      <p>${esc(l.anchor)}</p>
      <div class="lt-ex">
        <div class="lt-shot" aria-hidden="true">
          <span class="lt-shot-side"><i></i><i></i><i></i><i></i><i></i></span>
          <span class="lt-shot-main">
            <small>Ihr Angebot</small>
            <b>${esc(l.offerTitle)}</b>
            <em>${esc(l.offerFor)}</em>
            <span class="lt-shot-tiles">${l.tiles.map(([n, t]) => `<span><b>${esc(n)}</b>${esc(t)}</span>`).join('')}</span>
          </span>
        </div>
        <div class="lt-pitch">
          <div class="lt-qr">${qr(l.slug)}</div>
          <ul>${l.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
          <b>Angebote nach Ihrer Regel, Zusage per Klick.</b>
          <span class="lt-url">rocketbase.io/angebot/${esc(l.slug)}</span>
        </div>
      </div>
      <p class="lt-cap">Ein Beispiel. Kunde, Inhalte und Preise sind erdacht.</p>
      <p><b>${esc(l.ask)}</b></p>
      <p class="lt-sig">Freundliche Grüße<br><span>Marten Prieß</span></p>
      <p class="lt-foot">Ihre Adresse stammt aus öffentlich zugänglichen Quellen. Keine Post mehr? Kurze Nachricht an datenschutz@rocketbase.io genügt.</p>`;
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
      variant[cur] = 1 - variant[cur];
      render();
      paper.querySelector('[data-body]')?.classList.add('fresh');
    }
  });

  render();
}
