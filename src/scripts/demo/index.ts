/**
 * Mountet alle Dummies ([data-demo]) und die Tabs der Produkt-Tour.
 * Eingebunden über components/demo/Demo.astro; Astro bündelt das Script einmal pro Seite.
 */
import { track } from '@/lib/track';
import { mountBoard } from './board';
import { mountPosts } from './posts';
import { mountCampaign } from './campaign';
import { mountFunnel } from './funnel';
import { mountChannels } from './channels';
import { mountLetter } from './letter';
import { mountCompose } from './compose';

type Mount = (el: HTMLElement, opts: Record<string, unknown>) => void;

const MOUNTS: Record<string, Mount> = {
  board: mountBoard as Mount,
  posts: mountPosts as Mount,
  campaign: mountCampaign as Mount,
  funnel: mountFunnel as Mount,
  channels: mountChannels as Mount,
  letter: mountLetter as Mount,
  compose: mountCompose as Mount,
};

function mountAll(scope: ParentNode) {
  scope.querySelectorAll<HTMLElement>('[data-demo]').forEach((el) => {
    if (el.dataset.mounted) return;
    // In versteckten Tabs erst beim Öffnen mounten.
    if (el.closest('.panel:not(.on)')) return;
    el.dataset.mounted = '1';
    const opts: Record<string, unknown> = el.dataset.opts ? JSON.parse(el.dataset.opts) : {};
    MOUNTS[el.dataset.demo!]?.(el, opts);
    // Erste echte Bedienung je Ansicht zählen: zeigt, welche Dummies Leute ausprobieren.
    const kind = el.dataset.demo!;
    const once = () => track('Demo', { ansicht: kind, seite: location.pathname }, `demo:${kind}`);
    el.addEventListener('pointerdown', once, { once: true });
    el.addEventListener('keydown', once, { once: true });
  });
}

function initTours() {
  document.querySelectorAll<HTMLElement>('[data-tour]').forEach((tour) => {
    const buttons = tour.querySelectorAll<HTMLButtonElement>('.tour-tabs button');
    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        buttons.forEach((x) => {
          x.classList.toggle('on', x === b);
          x.setAttribute('aria-selected', String(x === b));
        });
        tour.querySelectorAll<HTMLElement>('.panel').forEach((p) => p.classList.toggle('on', p.dataset.panel === b.dataset.tab));
        tour.querySelectorAll<HTMLElement>('.tour-cap [data-cap]').forEach((c) => {
          c.hidden = c.dataset.cap !== b.dataset.tab;
        });
        const title = tour.querySelector<HTMLElement>('[data-title-slot]');
        if (title && b.dataset.title) title.textContent = b.dataset.title;
        tour.querySelectorAll<HTMLElement>('.app-side .item').forEach((it) => it.classList.toggle('on', it.dataset.nav === b.dataset.tab));
        mountAll(tour);
      }),
    );
  });
}

initTours();
requestAnimationFrame(() => mountAll(document));
