import { DAILY, FUNNEL, fmt } from './data';

const TIPS: Record<number, string> = {
  1: 'Fast die Hälfte startet das Quiz nicht. Steht die erste Frage schon ohne Scrollen im Bild?',
  2: 'Wer das Quiz anfängt, bleibt meist dran. Hier gibt es wenig zu holen.',
  3: 'Hier gehen die meisten verloren. Das Formular fragt nach Telefon und Firma; für ein Probierpaket reichen Name und Adresse.',
  4: 'Gut die Hälfte schickt ab, was sie angefangen hat. Ein Hinweis auf kostenlosen Versand direkt am Knopf hilft oft.',
};

/** Trichter der Funnel-Seite plus Verlauf je Tag. Ein Klick auf einen Schritt erklärt ihn. */
export function mountFunnel(root: HTMLElement): void {
  let f = 1;
  // Der Schritt mit dem größten Verlust ist zu Beginn gewählt.
  const drops = FUNNEL.map((s, i) => (i ? 1 - s.n / FUNNEL[i - 1].n : 0));
  const worst = drops.indexOf(Math.max(...drops));
  let pick = worst;

  root.innerHTML = `<div class="fn">
    <div class="fn-head"><strong>Probierpaket-Seite</strong><span class="seg">${[
      ['0.5', '7 Tage'],
      ['1', '14 Tage'],
      ['2.2', '30 Tage'],
    ]
      .map(([v, l]) => `<button type="button" data-f="${v}" class="${v === '1' ? 'on' : ''}">${l}</button>`)
      .join('')}</span></div>
    <div class="fn-steps" data-steps></div>
    <div class="fn-tip" data-tip aria-live="polite"></div>
    <div class="fn-days"><div class="fn-days-head"><b>Besucher je Tag</b><span><i></i>Besucher <i class="b"></i>Leads</span></div><div class="fn-bars" data-bars></div></div>
  </div>`;

  const steps = root.querySelector<HTMLElement>('[data-steps]')!;
  const tip = root.querySelector<HTMLElement>('[data-tip]')!;
  const bars = root.querySelector<HTMLElement>('[data-bars]')!;

  const render = () => {
    const top = FUNNEL[0].n * f;
    steps.innerHTML = FUNNEL.map((s, i) => {
      const n = Math.round(s.n * f);
      const w = Math.max(4, (n / top) * 100);
      const rate = i ? `${fmt((s.n / FUNNEL[i - 1].n) * 100, 1)} % vom Schritt davor` : 'Start';
      return `<button type="button" class="fn-step ${i === worst ? 'worst' : ''} ${i === pick ? 'on' : ''}" data-i="${i}">
        <span class="fn-l">${s.label}</span>
        <span class="fn-track"><b style="width:${w}%"></b></span>
        <span class="fn-n"><b>${fmt(n)}</b><small>${rate}</small></span>
      </button>`;
    }).join('');
    tip.innerHTML = pick
      ? `<span class="ib-ai" aria-hidden="true">✦</span><p><b>${FUNNEL[pick - 1].label} → ${FUNNEL[pick].label}:</b> ${TIPS[pick]}</p>`
      : '<span class="ib-ai" aria-hidden="true">✦</span><p>Klick auf einen Schritt, dann sage ich dir, was dort auffällt.</p>';

    const days = f < 1 ? DAILY.slice(-7) : f > 1 ? [...DAILY, ...DAILY.map((d) => Math.round(d * 0.86))].slice(0, 30) : DAILY;
    const max = Math.max(...days);
    bars.innerHTML = days
      .map((d, i) => {
        const leads = Math.max(0, Math.round(d * 0.046 + ((i * 7) % 3) - 1));
        return `<div class="fn-bar" title="${fmt(d)} Besucher, ${leads} Leads"><b style="height:${(d / max) * 100}%"></b><i style="height:${(leads / max) * 100 * 4}%"></i></div>`;
      })
      .join('');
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
    const s = t.closest<HTMLButtonElement>('[data-i]');
    if (s) {
      pick = Number(s.dataset.i);
      render();
    }
  });

  render();
}
