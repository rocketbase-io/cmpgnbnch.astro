import { ADS, esc, eur, fmt, type Ad } from './data';
import { motifHtml } from './motif';

type SortKey = 'spend' | 'impr' | 'clicks' | 'ctr' | 'visits' | 'leads' | 'cpl';

const PERIODS = [
  { key: '7', label: '7 Tage', f: 0.46 },
  { key: '14', label: '14 Tage', f: 1 },
  { key: '30', label: 'Seit Start', f: 1.74 },
];

const COLS: Array<{ key: SortKey; label: string }> = [
  { key: 'spend', label: 'Ausgaben' },
  { key: 'impr', label: 'Impr.' },
  { key: 'clicks', label: 'Klicks' },
  { key: 'ctr', label: 'CTR' },
  { key: 'visits', label: 'Besucher' },
  { key: 'leads', label: 'Leads' },
  { key: 'cpl', label: '€ je Lead' },
];

/**
 * Kampagne: Kennzahlen von Meta (Ausgaben bis Klicks) und von der eigenen Seite (Besucher bis
 * Leads) in einer Zeile, darunter die Anzeigen zum Sortieren und Pausieren.
 */
export function mountCampaign(root: HTMLElement, opts: { compact?: boolean }): void {
  const ads: Ad[] = ADS.map((a) => ({ ...a }));
  let f = 1;
  let sort: SortKey = 'cpl';
  let dir = 1;
  let hintDone = false;

  const scaled = (a: Ad) => ({
    spend: a.spend * f,
    impr: Math.round(a.impr * f),
    clicks: Math.round(a.clicks * f),
    visits: Math.round(a.visits * f),
    leads: Math.max(0, Math.round(a.leads * f)),
  });
  const val = (a: Ad, k: SortKey) => {
    const s = scaled(a);
    if (k === 'ctr') return s.clicks / s.impr;
    if (k === 'cpl') return s.leads ? s.spend / s.leads : Infinity;
    return s[k];
  };

  if (opts.compact) {
    // Kleine Karte für den Hero: nur die Zeile mit den Kennzahlen.
    const t = ads.reduce((acc, a) => ({ spend: acc.spend + a.spend, clicks: acc.clicks + a.clicks, leads: acc.leads + a.leads }), { spend: 0, clicks: 0, leads: 0 });
    root.innerHTML = `<div class="cp-mini">
      <div class="cp-mini-head"><b>Abo-Welle 4</b><span class="live-pill"><span class="pulse"></span>Live</span></div>
      <div class="cp-mini-row">
        <div><small>Ausgaben</small><b>${eur(t.spend)}</b></div>
        <div><small>Klicks</small><b>${fmt(t.clicks)}</b></div>
        <div class="hot"><small>Leads</small><b>${t.leads}</b><em>${eur(t.spend / t.leads)} je Stück</em></div>
      </div>
      <div class="cp-mini-bar">${ads.map((a) => `<i style="flex:${a.leads};background:${a.leads > 15 ? 'var(--signal-500)' : 'var(--signal-300)'}" title="${esc(a.name)}"></i>`).join('')}</div>
      <small class="cp-mini-note">Leads je Anzeige, Quelle: eure Website</small>
    </div>`;
    return;
  }

  root.innerHTML = `<div class="cp">
    <div class="cp-head">
      <div><span class="cp-tor">Tor 2 · Probierpaket</span><strong>Abo-Welle 4</strong></div>
      <span class="live-pill"><span class="pulse"></span>Live seit 25.11.</span>
      <span class="seg cp-period">${PERIODS.map((p) => `<button type="button" data-f="${p.f}" class="${p.f === 1 ? 'on' : ''}">${p.label}</button>`).join('')}</span>
    </div>
    <div class="cp-kpis" data-kpis></div>
    <div class="cp-hint" data-hint></div>
    <div class="cp-table-wrap"><table class="cp-table"><thead data-thead></thead><tbody data-tbody></tbody></table></div>
    <p class="cp-src"><span><i style="background:var(--ch-fb)"></i>Ausgaben bis Klicks aus Meta</span><span><i style="background:var(--signal-500)"></i>Besucher und Leads von eurer Website</span></p>
  </div>`;

  const kpis = root.querySelector<HTMLElement>('[data-kpis]')!;
  const thead = root.querySelector<HTMLElement>('[data-thead]')!;
  const tbody = root.querySelector<HTMLElement>('[data-tbody]')!;
  const hint = root.querySelector<HTMLElement>('[data-hint]')!;

  const render = () => {
    const tot = ads.map(scaled).reduce(
      (acc, s) => ({ spend: acc.spend + s.spend, impr: acc.impr + s.impr, clicks: acc.clicks + s.clicks, visits: acc.visits + s.visits, leads: acc.leads + s.leads }),
      { spend: 0, impr: 0, clicks: 0, visits: 0, leads: 0 },
    );
    const tile = (label: string, v: string, sub: string, cls = '') => `<div class="${cls}"><small>${label}</small><b>${v}</b><span>${sub}</span></div>`;
    kpis.innerHTML =
      tile('Ausgaben', eur(tot.spend), `${fmt((tot.spend / tot.impr) * 1000, 2)} € je 1.000`) +
      tile('Impressionen', fmt(tot.impr), `≈ ${fmt(tot.impr / 1.4)} Personen`) +
      tile('Klicks', fmt(tot.clicks), `${eur(tot.spend / tot.clicks)} je Stück · CTR ${fmt((tot.clicks / tot.impr) * 100, 2)} %`) +
      tile('Besucher', fmt(tot.visits), `${fmt((tot.visits / tot.clicks) * 100)} % der Klicks`) +
      tile('Leads', fmt(tot.leads), `${eur(tot.spend / Math.max(tot.leads, 1))} je Stück · ${fmt((tot.leads / tot.visits) * 100, 1)} % der Besucher`, 'hot');

    thead.innerHTML = `<tr><th>Anzeige</th>${COLS.map(
      (c) => `<th class="num"><button type="button" data-sort="${c.key}" class="${sort === c.key ? 'on' : ''}">${sort === c.key ? (dir > 0 ? '↑ ' : '↓ ') : ''}${c.label}</button></th>`,
    ).join('')}<th class="num">Läuft</th></tr>`;

    const live = ads.filter((a) => a.leads > 0);
    const cpls = live.map((a) => val(a, 'cpl'));
    const best = Math.min(...cpls);
    const worst = Math.max(...cpls);
    const rows = [...ads].sort((a, b) => (val(a, sort) - val(b, sort)) * dir);
    tbody.innerHTML = rows
      .map((a) => {
        const s = scaled(a);
        const cpl = val(a, 'cpl');
        const tag = cpl === best ? '<span class="tag good">günstigste</span>' : cpl === worst ? '<span class="tag bad">teuerste</span>' : '';
        return `<tr class="${a.live ? '' : 'off'}">
          <td><div class="cp-ad"><span class="cp-thumb">${motifHtml(a.motif, { size: 'xs' })}</span><span><b>${esc(a.name)}</b><small>${esc(a.group)}</small></span></div></td>
          <td class="num">${eur(s.spend)}</td><td class="num">${fmt(s.impr)}</td><td class="num">${fmt(s.clicks)}</td>
          <td class="num">${fmt((s.clicks / s.impr) * 100, 2)} %</td><td class="num">${fmt(s.visits)}</td><td class="num"><b>${s.leads}</b></td>
          <td class="num">${Number.isFinite(cpl) ? eur(cpl) : '—'} ${tag}</td>
          <td class="num"><button type="button" class="sw ${a.live ? 'on' : ''}" role="switch" aria-checked="${a.live}" aria-label="${esc(a.name)} ${a.live ? 'pausieren' : 'aktivieren'}" data-toggle="${esc(a.name)}"><i></i></button></td>
        </tr>`;
      })
      .join('');

    // Hinweis nur zu Anzeigen, die noch laufen: die teuerste davon gegen die günstigste insgesamt.
    const running = ads.filter((a) => a.live && a.leads > 0).sort((x, y) => val(y, 'cpl') - val(x, 'cpl'));
    const bad = running.length > 1 ? running[0] : undefined;
    const good = ads.find((a) => val(a, 'cpl') === best);
    const badCpl = bad ? val(bad, 'cpl') : 0;
    hint.innerHTML =
      bad && good && bad !== good && !hintDone
        ? `<span class="ib-ai" aria-hidden="true">✦</span><p><b>${esc(bad.name)}</b> kostet ${eur(badCpl)} je Lead, ${fmt(badCpl / best, 1)}-mal so viel wie <b>${esc(good.name)}</b>. Pausieren und das Budget umschichten?</p><button type="button" class="btn btn-sm" data-fix>Pausieren</button>`
        : hintDone
          ? `<span class="ib-ai" aria-hidden="true">✦</span><p>Erledigt. Ab morgen bekommt <b>${esc(good!.name)}</b> das Budget. Die alten Zahlen zählen weiter mit.</p>`
          : '';
    hint.hidden = !hint.innerHTML;
  };

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const p = t.closest<HTMLButtonElement>('[data-f]');
    if (p) {
      f = Number(p.dataset.f);
      root.querySelectorAll('[data-f]').forEach((b) => b.classList.toggle('on', b === p));
      render();
      return;
    }
    const s = t.closest<HTMLButtonElement>('[data-sort]');
    if (s) {
      const k = s.dataset.sort as SortKey;
      dir = sort === k ? -dir : k === 'cpl' ? 1 : -1;
      sort = k;
      render();
      return;
    }
    const tg = t.closest<HTMLButtonElement>('[data-toggle]');
    if (tg) {
      const a = ads.find((x) => x.name === tg.dataset.toggle)!;
      a.live = !a.live;
      render();
      return;
    }
    if (t.closest('[data-fix]')) {
      const live = ads.filter((a) => a.live && a.leads > 0);
      const worst = live.sort((a, b) => val(b, 'cpl') - val(a, 'cpl'))[0];
      if (worst) worst.live = false;
      hintDone = true;
      render();
    }
  });

  render();
}
