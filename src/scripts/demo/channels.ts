import { CHANNELS, CHANNEL_DATA, WATCHED, esc, fmt, type ChannelPost, type Motif } from './data';
import { formatIcon, motifHtml } from './motif';

type Tab = 'ig' | 'fb' | 'li' | 'watch';
const TABS: Array<{ key: Tab; label: string }> = [
  { key: 'ig', label: 'Instagram' },
  { key: 'fb', label: 'Facebook' },
  { key: 'li', label: 'LinkedIn' },
  { key: 'watch', label: 'Beobachtet' },
];

/**
 * Kanäle: eigene Profile nebeneinander mit Zahlen pro Post, dazu fremde Profile,
 * die man im Blick behalten will.
 */
export function mountChannels(root: HTMLElement, opts: { tab?: Tab }): void {
  let tab: Tab = opts.tab ?? 'ig';
  let sortBy: 'when' | 'views' = 'when';

  root.innerHTML = `<div class="chn">
    <div class="chn-tabs" role="tablist">${TABS.map(
      (t) => `<button type="button" role="tab" data-tab="${t.key}" style="--c:${t.key === 'watch' ? 'var(--ink)' : CHANNELS[t.key].color}">${t.key === 'watch' ? '👁 ' : ''}${t.label}</button>`,
    ).join('')}</div>
    <div data-body></div>
  </div>`;
  const body = root.querySelector<HTMLElement>('[data-body]')!;

  const tile = (p: ChannelPost, best: boolean) => `<div class="chn-post ${best ? 'best' : ''}" tabindex="0">
      ${motifHtml(p.motif, { size: 'xs', format: p.format })}
      <span class="chn-fmt">${formatIcon(p.format)}</span>
      ${best ? '<span class="chn-best">Bester Post</span>' : ''}
      <span class="chn-over"><b>${fmt(p.views)}</b> Aufrufe<br>♥ ${fmt(p.likes)} · 💬 ${fmt(p.comments)}<small>${p.when}</small></span>
    </div>`;

  const own = (key: 'ig' | 'fb' | 'li') => {
    const d = CHANNEL_DATA[key];
    const posts = [...d.posts].sort((a, b) => (sortBy === 'views' ? b.views - a.views : 0));
    const top = Math.max(...d.posts.map((p) => p.views));
    const avgLikes = d.posts.reduce((s, p) => s + p.likes, 0) / d.posts.length;
    const byFormat = (['reel', 'karussell', 'bild'] as const)
      .map((fm) => {
        const ps = d.posts.filter((p) => p.format === fm);
        return ps.length ? { fm, avg: ps.reduce((s, p) => s + p.views, 0) / ps.length } : null;
      })
      .filter(Boolean) as Array<{ fm: 'reel' | 'karussell' | 'bild'; avg: number }>;
    const maxAvg = Math.max(...byFormat.map((b) => b.avg));
    const label = { reel: 'Reels', karussell: 'Karussells', bild: 'Einzelbilder' };
    return `<div class="chn-own">
      <div class="chn-profile" style="--c:${CHANNELS[key].color}">
        <span class="chn-av">RK</span>
        <div><b>${esc(d.handle)}</b><small>${CHANNELS[key].name} · verbunden</small></div>
        <div class="chn-nums">
          <div><b>${fmt(d.followers)}</b><small>Follower <em>+${d.delta}</em></small></div>
          <div><b>${fmt(d.reach)}</b><small>Reichweite 14 Tage</small></div>
          <div><b>${fmt(avgLikes)}</b><small>Likes je Post</small></div>
        </div>
      </div>
      <div class="chn-split">
        <div>
          <div class="chn-sub"><b>Letzte Posts</b><span class="seg"><button type="button" data-sort="when" class="${sortBy === 'when' ? 'on' : ''}">Neueste</button><button type="button" data-sort="views" class="${sortBy === 'views' ? 'on' : ''}">Meiste Aufrufe</button></span></div>
          <div class="chn-grid ${key === 'li' ? 'wide' : ''}">${posts.map((p) => tile(p, p.views === top)).join('')}</div>
        </div>
        <div class="chn-side">
          <b>Aufrufe je Format</b>
          ${byFormat
            .sort((a, b) => b.avg - a.avg)
            .map((b) => `<div class="chn-fbar"><span>${label[b.fm]}</span><span class="track"><i style="width:${(b.avg / maxAvg) * 100}%"></i></span><span class="v">${fmt(b.avg)}</span></div>`)
            .join('')}
          <p class="chn-note"><span class="ib-ai" aria-hidden="true">✦</span>${
            byFormat[0]?.fm === 'reel'
              ? `Reels holen hier im Schnitt ${fmt(byFormat[0].avg / (byFormat[byFormat.length - 1].avg || 1), 1)}-mal so viele Aufrufe wie ${label[byFormat[byFormat.length - 1].fm]}.`
              : `${label[byFormat[0].fm]} laufen auf ${CHANNELS[key].name} am besten.`
          } Soll ich für nächste Woche zwei davon aufs Ideenboard legen?</p>
        </div>
      </div>
    </div>`;
  };

  const watch = () => `<div class="chn-watch">
      <p class="chn-watch-lead">Fremde Profile, die ihr im Blick behalten wollt: Wettbewerber, Vorbilder, Partner. Öffentlich sichtbare Posts, einmal am Tag abgeholt.</p>
      ${WATCHED.map((w) => {
        const m: Motif = { kicker: '', sub: '', ...w.top };
        return `<div class="chn-w">
          <div class="chn-w-thumb">${motifHtml(m, { size: 'xs', brand: w.name })}</div>
          <div class="chn-w-main">
            <div class="chn-w-head"><b>${esc(w.name)}</b><span class="ch-chip" style="--c:${CHANNELS[w.ch].color}">${CHANNELS[w.ch].short}</span><small>${esc(w.handle)}</small></div>
            <div class="chn-w-nums"><span><b>${fmt(w.followers)}</b> Follower</span><span><b>${fmt(w.perWeek, 1)}</b> Posts je Woche</span><span><b>${fmt(w.avgLikes)}</b> Likes je Post</span></div>
            <div class="chn-mix" title="Formate der letzten 30 Posts">
              <i style="flex:${w.mix.reel};background:var(--signal-500)"></i><i style="flex:${w.mix.karussell};background:var(--signal-300)"></i><i style="flex:${w.mix.bild};background:var(--neutral-400)"></i>
            </div>
            <div class="chn-mix-l"><span><i style="background:var(--signal-500)"></i>Reels ${w.mix.reel} %</span><span><i style="background:var(--signal-300)"></i>Karussells ${w.mix.karussell} %</span><span><i style="background:var(--neutral-400)"></i>Bilder ${w.mix.bild} %</span></div>
            <p class="chn-note"><span class="ib-ai" aria-hidden="true">✦</span>${esc(w.note)}</p>
          </div>
        </div>`;
      }).join('')}
      <button type="button" class="chn-add" data-add>+ Profil beobachten</button>
    </div>`;

  const render = () => {
    root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b) => {
      b.classList.toggle('on', b.dataset.tab === tab);
      b.setAttribute('aria-selected', String(b.dataset.tab === tab));
    });
    body.innerHTML = tab === 'watch' ? watch() : own(tab);
  };

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const b = t.closest<HTMLButtonElement>('[data-tab]');
    if (b) {
      tab = b.dataset.tab as Tab;
      render();
      return;
    }
    const s = t.closest<HTMLButtonElement>('[data-sort]');
    if (s) {
      sortBy = s.dataset.sort as typeof sortBy;
      render();
      return;
    }
    const add = t.closest<HTMLButtonElement>('[data-add]');
    if (add) {
      add.outerHTML = '<div class="chn-add done">In der Beta gebt ihr hier einen Profil-Link ein. Ab dann holt campaignbench die öffentlichen Posts einmal am Tag ab.</div>';
    }
  });

  render();
}
