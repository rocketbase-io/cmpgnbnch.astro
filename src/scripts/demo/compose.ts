import { COMPOSE, esc, type ComposePreset, type PhotoKey } from './data';
import { PHOTOS, logoHtml, motifHtml } from './motif';

const PHOTO_LABEL: Record<PhotoKey, string> = {
  barista: 'Lena, Barista',
  roester: 'Tom, Röster',
  bohnen: 'Kühlsieb',
  aufguss: 'Aufguss',
  buero: 'Kundenbüro',
  tasse: 'Cappuccino',
  tuete: 'Tüte',
};
const MATERIAL: PhotoKey[] = ['barista', 'roester', 'aufguss', 'buero'];

/**
 * „Neue Idee“: links das Material (Fotos, Logo, Farben) und der Auftrag in einem Satz,
 * rechts drei Vorschläge daraus. Zeigt, was die KI braucht und was zurückkommt.
 */
export function mountCompose(root: HTMLElement): void {
  let preset: ComposePreset = COMPOSE[0];
  let photo: PhotoKey = preset.photo;
  let busy = false;
  const taken = new Set<string>();

  root.innerHTML = `<div class="cmp">
    <div class="cmp-in">
      <div>
        <span class="cmp-label">Eure Fotos</span>
        <div class="cmp-mat" data-mat></div>
      </div>
      <div>
        <span class="cmp-label">Logo und Farben</span>
        <div class="cmp-brand">${logoHtml()}<span class="cmp-sw"><i style="background:#3554d1"></i><i style="background:#fbf4e6"></i><i style="background:#1d1410"></i><i style="background:#f2b233"></i></span></div>
      </div>
      <div>
        <span class="cmp-label">Die Idee in einem Satz</span>
        <div class="cmp-presets" data-presets></div>
      </div>
      <textarea class="cmp-prompt" data-prompt aria-label="Auftrag an die KI" maxlength="240"></textarea>
      <button type="button" class="btn cmp-go" data-go>✦ Drei Vorschläge erzeugen</button>
    </div>
    <div class="cmp-out">
      <div class="cmp-out-head" data-head aria-live="polite"></div>
      <div class="cmp-grid" data-grid></div>
    </div>
  </div>`;

  const mat = root.querySelector<HTMLElement>('[data-mat]')!;
  const presets = root.querySelector<HTMLElement>('[data-presets]')!;
  const prompt = root.querySelector<HTMLTextAreaElement>('[data-prompt]')!;
  const go = root.querySelector<HTMLButtonElement>('[data-go]')!;
  const head = root.querySelector<HTMLElement>('[data-head]')!;
  const grid = root.querySelector<HTMLElement>('[data-grid]')!;

  const renderInputs = () => {
    mat.innerHTML = MATERIAL.map(
      (k) => `<button type="button" class="cmp-photo ${k === photo ? 'on' : ''}" data-photo="${k}" aria-pressed="${k === photo}" title="${esc(PHOTOS[k].alt)}"><img src="${PHOTOS[k].src}" alt="" loading="lazy" /><small>${PHOTO_LABEL[k]}</small></button>`,
    ).join('');
    presets.innerHTML = COMPOSE.map((p) => `<button type="button" class="${p.id === preset.id ? 'on' : ''}" data-preset="${p.id}">${esc(p.label)}</button>`).join('');
  };

  const renderOut = () => {
    head.innerHTML = `<span class="ib-ai" aria-hidden="true">✦</span><span>Drei Vorschläge mit dem Foto „${PHOTO_LABEL[photo]}“, eurem Logo und euren Farben:</span>`;
    grid.innerHTML = preset.variants
      .map((v, i) => {
        const key = `${preset.id}-${i}`;
        return `<div class="cmp-var">
          <div class="cmp-frame">${motifHtml({ ...v.motif, photo }, { size: 'md' })}</div>
          <b>${String.fromCharCode(65 + i)} · ${esc(v.name)}</b>
          <p>${esc(v.why)}</p>
          <button type="button" data-take="${key}" class="${taken.has(key) ? 'done' : ''}">${taken.has(key) ? '✓ Liegt auf dem Board' : 'Aufs Ideenboard'}</button>
        </div>`;
      })
      .join('');
  };

  const generate = () => {
    if (busy) return;
    busy = true;
    go.disabled = true;
    head.innerHTML = '<span class="ib-ai" aria-hidden="true">✦</span><span>Die KI liest Auftrag, Markenkontext und Foto …</span>';
    grid.innerHTML = '<div class="cmp-skel"></div><div class="cmp-skel"></div><div class="cmp-skel"></div>';
    setTimeout(() => {
      renderOut();
      busy = false;
      go.disabled = false;
    }, 1200);
  };

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const ph = t.closest<HTMLButtonElement>('[data-photo]');
    if (ph) {
      photo = ph.dataset.photo as PhotoKey;
      renderInputs();
      generate();
      return;
    }
    const pr = t.closest<HTMLButtonElement>('[data-preset]');
    if (pr) {
      preset = COMPOSE.find((p) => p.id === pr.dataset.preset)!;
      photo = preset.photo;
      prompt.value = preset.prompt;
      renderInputs();
      generate();
      return;
    }
    if (t.closest('[data-go]')) {
      generate();
      return;
    }
    const take = t.closest<HTMLButtonElement>('[data-take]');
    if (take && !take.classList.contains('done')) {
      taken.add(take.dataset.take!);
      take.classList.add('done');
      take.textContent = '✓ Liegt auf dem Board';
    }
  });

  prompt.value = preset.prompt;
  renderInputs();
  renderOut();
}
