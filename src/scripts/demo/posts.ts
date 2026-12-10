import { CHANNELS, POSTS, esc, fmt, type Post } from './data';
import { formatIcon, motifHtml } from './motif';

const SLOTS = ['Mo, 14.12. · 07:30', 'Mi, 16.12. · 12:00', 'Fr, 18.12. · 18:00'];
const COLS: Array<{ key: Post['col']; label: string }> = [
  { key: 'arbeit', label: 'In Arbeit' },
  { key: 'bereit', label: 'Bereit' },
  { key: 'live', label: 'Veröffentlicht' },
];
const WEEK = ['Mo 14.', 'Di 15.', 'Mi 16.', 'Do 17.', 'Fr 18.', 'Sa 19.', 'So 20.'];

/** Posts-Board: Spalten In Arbeit, Bereit, Veröffentlicht, dazu eine Wochenansicht. */
export function mountPosts(root: HTMLElement): void {
  const posts: Post[] = POSTS.map((p) => ({ ...p }));
  let view: 'board' | 'cal' = 'board';
  let picking: string | null = null;

  root.innerHTML = `<div class="pb">
    <div class="pb-bar">
      <span class="seg"><button type="button" class="on" data-view="board">Board</button><button type="button" data-view="cal">Kalender</button></span>
      <span class="pb-status"><span class="dot-ok"></span>Meta verbunden</span>
      <span class="pb-status"><span class="dot-ok"></span>LinkedIn verbunden</span>
    </div>
    <div data-body></div>
  </div>`;
  const body = root.querySelector<HTMLElement>('[data-body]')!;

  const chips = (p: Post) => p.channels.map((c) => `<span class="ch-chip" style="--c:${CHANNELS[c].color}">${CHANNELS[c].short}</span>`).join('');

  const card = (p: Post) => {
    let act: string;
    if (p.col === 'arbeit') {
      act =
        picking === p.id
          ? `<div class="pb-slots"><small>Wann soll er raus?</small>${SLOTS.map((s) => `<button type="button" data-slot="${s}" data-id="${p.id}">${s}</button>`).join('')}</div>`
          : `<button type="button" class="pb-act" data-approve="${p.id}">Freigeben und einplanen</button>`;
    } else if (p.col === 'bereit') {
      act = `<div class="pb-when"><span>⏱ ${esc(p.when!)}</span><button type="button" class="pb-act ghost" data-now="${p.id}">Jetzt posten</button></div>`;
    } else {
      act = `<div class="pb-live"><span>Veröffentlicht · ${esc(p.when!)}</span>${p.channels.map((c) => `<span class="ok">${CHANNELS[c].short} ✓</span>`).join('')}</div>
        <div class="pb-stats"><div><b data-count="${p.views}">${fmt(p.views ?? 0)}</b><small>Aufrufe</small></div><div><b>${fmt(p.likes ?? 0)}</b><small>Likes</small></div><div><b>${fmt(p.saved ?? 0)}</b><small>Gespeichert</small></div></div>`;
    }
    return `<div class="pb-card" data-card="${p.id}">
      <div class="pb-card-top"><div class="pb-thumb">${motifHtml(p.motif, { size: 'xs', format: p.format })}</div>
      <div><strong>${esc(p.title)}</strong><small>${formatIcon(p.format)} ${esc(p.meta)}</small><span class="pb-chips">${chips(p)}</span></div></div>
      ${act}
    </div>`;
  };

  const renderBoard = () => {
    const live = posts.filter((p) => p.col === 'live');
    const views = live.reduce((s, p) => s + (p.views ?? 0), 0);
    body.innerHTML = `<div class="pb-cols">${COLS.map((c) => {
      const list = posts.filter((p) => p.col === c.key);
      const sub =
        c.key === 'arbeit'
          ? `<span><b>${list.length}</b> Entwürfe</span>`
          : c.key === 'bereit'
            ? `<span><b>${list.length}</b> eingeplant</span>`
            : `<span><b>${fmt(views)}</b> Aufrufe · 14 Tage</span>`;
      return `<div class="pb-col pb-${c.key}"><div class="pb-col-head"><b>${c.label}</b><span class="cnt">${list.length}</span>${sub}</div>
        <div class="pb-list">${list.map(card).join('') || '<div class="pb-empty">Leer</div>'}</div></div>`;
    }).join('')}</div>`;
  };

  const renderCal = () => {
    const at = (p: Post) => WEEK.findIndex((d) => p.when?.includes(d.split(' ')[1]));
    body.innerHTML = `<div class="pb-cal">${WEEK.map((d, i) => {
      const day = posts.filter((p) => p.col === 'bereit' && at(p) === i);
      return `<div class="pb-day ${i > 4 ? 'we' : ''}"><span class="pb-dn">${d}</span>${day
        .map((p) => `<div class="pb-ev" style="--c:${CHANNELS[p.channels[0]].color}"><small>${esc(p.when!.split('· ')[1])}</small>${esc(p.title)}</div>`)
        .join('')}</div>`;
    }).join('')}</div>
    <p class="pb-cal-note">Eingeplant sind nur Posts aus „Bereit“. Gib einen Entwurf im Board frei, dann taucht er hier auf.</p>`;
  };

  const render = () => (view === 'board' ? renderBoard() : renderCal());

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const v = t.closest<HTMLButtonElement>('[data-view]');
    if (v) {
      view = v.dataset.view as typeof view;
      root.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('on', b === v));
      render();
      return;
    }
    const ap = t.closest<HTMLButtonElement>('[data-approve]');
    if (ap) {
      picking = ap.dataset.approve!;
      render();
      return;
    }
    const sl = t.closest<HTMLButtonElement>('[data-slot]');
    if (sl) {
      const p = posts.find((x) => x.id === sl.dataset.id)!;
      p.col = 'bereit';
      p.when = sl.dataset.slot!;
      picking = null;
      render();
      root.querySelector(`[data-card="${p.id}"]`)?.classList.add('bump');
      return;
    }
    const now = t.closest<HTMLButtonElement>('[data-now]');
    if (now) {
      const p = posts.find((x) => x.id === now.dataset.now)!;
      p.col = 'live';
      p.when = 'gerade eben';
      p.views = 0;
      p.likes = 0;
      p.saved = 0;
      render();
      // Zahlen laufen hoch, damit man sieht, dass sie live nachkommen.
      const el = root.querySelector<HTMLElement>(`[data-card="${p.id}"]`);
      el?.classList.add('bump');
      let step = 0;
      const tick = setInterval(() => {
        step += 1;
        p.views = Math.round(step * 37 + Math.random() * 12);
        p.likes = Math.round(step * 2.6);
        p.saved = Math.round(step * 0.7);
        const b = el?.querySelectorAll<HTMLElement>('.pb-stats b');
        if (b) {
          b[0].textContent = fmt(p.views);
          b[1].textContent = fmt(p.likes);
          b[2].textContent = fmt(p.saved);
        }
        if (step >= 14) clearInterval(tick);
      }, 350);
    }
  });

  render();
}
