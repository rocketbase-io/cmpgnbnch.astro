import { CHANNELS, FORMATS, IDEAS, NEW_IDEAS, PROMPTS, esc, type Idea } from './data';
import { formatIcon, motifHtml } from './motif';

interface BoardIdea extends Idea {
  /** Zählt, welche Antwort aus `rounds` als Nächstes kommt */
  next: number;
  fresh?: boolean;
}

const STATUS: Record<Idea['status'], string> = {
  idee: 'Idee',
  arbeit: 'In Arbeit',
  board: 'Auf dem Posts-Board',
};

/**
 * Ideenboard: Karten mit Motiven, Auswahl per Klick, Chat mit der KI rechts.
 * Ein Vorschlag erzeugt eine neue Runde der gewählten Karte oder legt neue Ideen aufs Board.
 */
export function mountBoard(root: HTMLElement, opts: { compact?: boolean }): void {
  const compact = !!opts.compact;
  // Kleine Fassung: das vorgewählte Advents-Karussell steht vorn, auf dem Handy bleibt nur diese Karte.
  const source = compact ? [IDEAS[1], IDEAS[0], IDEAS[2]] : IDEAS;
  const ideas: BoardIdea[] = source.map((i) => ({ ...i, motif: { ...i.motif }, next: 0 }));
  const selected = new Set<string>(compact ? ['advent'] : []);
  let newIdx = 0;
  let busy = false;

  root.innerHTML = `<div class="ib ${compact ? 'ib-compact' : ''}">
    <div class="ib-canvas">
      ${compact ? '' : `<div class="ib-bar"><span class="ib-crumb">Ideenboards <span>/</span> <b>Winter 2026</b></span><span class="ib-hint">${'<span class="hint-mouse">Klick wählt eine Karte, ⌘-Klick mehrere.</span><span class="hint-touch">Tipp wählt eine Karte.</span>'}</span></div>`}
      <div class="ib-grid" data-grid></div>
    </div>
    <aside class="ib-chat">
      <div class="ib-chat-head"><span class="ib-ai" aria-hidden="true">✦</span><div><b>KI-Assistent</b><small><span class="pulse"></span> Werkstatt bereit</small></div></div>
      <div class="ib-msgs" data-msgs aria-live="polite"></div>
      <div class="ib-prompts" data-prompts></div>
      <form class="ib-input" data-form>
        <span class="ib-ctx" data-ctx></span>
        <div><input type="text" maxlength="160" placeholder="Was soll sich ändern?" aria-label="Nachricht an die KI" /><button type="submit" aria-label="Senden">↑</button></div>
      </form>
    </aside>
  </div>`;

  const grid = root.querySelector<HTMLElement>('[data-grid]')!;
  const msgs = root.querySelector<HTMLElement>('[data-msgs]')!;
  const ctx = root.querySelector<HTMLElement>('[data-ctx]')!;
  const prompts = root.querySelector<HTMLElement>('[data-prompts]')!;
  const form = root.querySelector<HTMLFormElement>('[data-form]')!;
  const input = form.querySelector('input')!;

  const card = (i: BoardIdea) => `<button type="button" class="ib-card ${selected.has(i.id) ? 'on' : ''} ${i.fresh ? 'fresh' : ''}" data-id="${i.id}" aria-pressed="${selected.has(i.id)}">
      <span class="ib-card-head">
        <span class="ib-fmt" title="${FORMATS[i.format]}">${formatIcon(i.format)}</span>
        ${i.channels.map((c) => `<span class="ch-chip" style="--c:${CHANNELS[c].color}">${CHANNELS[c].short}</span>`).join('')}
        <span class="ib-title">${esc(i.title)}</span>
      </span>
      <span class="ib-motif">${motifHtml(i.motif, { size: 'sm', format: i.format, slides: i.slides })}
        <span class="ib-status st-${i.status}">${STATUS[i.status]}</span>
      </span>
      <span class="ib-card-foot"><span>${FORMATS[i.format]}${i.slides ? ` · ${i.slides} Slides` : ''}</span><span class="ib-round">Runde ${i.round}</span></span>
    </button>`;

  const renderGrid = () => {
    grid.innerHTML = ideas.map(card).join('');
  };

  const renderCtx = () => {
    const sel = ideas.filter((i) => selected.has(i.id));
    ctx.innerHTML = sel.length
      ? sel.map((i) => `<span>${formatIcon(i.format)} ${esc(i.title)}</span>`).join('')
      : '<span>▦ Ganzes Board</span>';
    const list = sel.length ? [...PROMPTS.slice(0, 2), 'Aufs Posts-Board'] : ['Fünf neue Ideen', 'Was fehlt dem Board?'];
    prompts.innerHTML = list.map((p) => `<button type="button" data-p="${esc(p)}">✎ ${esc(p)}</button>`).join('');
  };

  const push = (who: 'me' | 'ai', html: string) => {
    const el = document.createElement('div');
    el.className = `ib-msg ${who}`;
    el.innerHTML = html;
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
    return el;
  };

  const flash = (id: string) => {
    const el = grid.querySelector<HTMLElement>(`[data-id="${id}"]`);
    el?.classList.add('bump');
    setTimeout(() => el?.classList.remove('bump'), 900);
  };

  const think = (then: () => void) => {
    busy = true;
    form.classList.add('busy');
    const t = push('ai', '<span class="ib-typing"><i></i><i></i><i></i></span>');
    setTimeout(() => {
      t.remove();
      then();
      busy = false;
      form.classList.remove('busy');
    }, 1100);
  };

  const ask = (text: string) => {
    if (busy || !text.trim()) return;
    const sel = ideas.filter((i) => selected.has(i.id));
    const tag = sel.length ? `<span class="ib-tag">${sel.map((i) => esc(i.title)).join(', ')}</span>` : '';
    push('me', `${tag}${esc(text)}`);

    if (text === 'Aufs Posts-Board' && sel.length) {
      think(() => {
        sel.forEach((i) => (i.status = 'board'));
        renderGrid();
        sel.forEach((i) => flash(i.id));
        push('ai', `Liegt auf dem Posts-Board unter „In Arbeit“. Termin und Kanal legst du dort fest, die Texte für ${sel.map((i) => i.channels.map((c) => CHANNELS[c].name).join(' und ')).join(', ')} habe ich schon geschrieben.`);
      });
      return;
    }

    if (!sel.length) {
      const count = text === 'Fünf neue Ideen' ? 5 : 2;
      think(() => {
        const added: string[] = [];
        for (let k = 0; k < count && newIdx < NEW_IDEAS.length; k++) {
          const n = NEW_IDEAS[newIdx++];
          const id = `neu-${newIdx}`;
          ideas.unshift({ ...n, id, round: 1, status: 'idee', rounds: [], next: 0, fresh: true, motif: { ...n.motif } });
          added.push(n.title);
        }
        renderGrid();
        if (!added.length) {
          push('ai', 'Für diesen Winter fällt mir gerade nichts mehr ein, das nicht schon auf dem Board liegt. Wähl eine Karte, dann arbeite ich an der weiter.');
          return;
        }
        const why =
          text === 'Was fehlt dem Board?'
            ? 'Es fehlen Silvester und ein Last-Minute-Angebot vor Weihnachten. Dazu zwei Vorschläge:'
            : `${added.length} neue Ideen liegen oben auf dem Board:`;
        push('ai', `${why}<ul>${added.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>`);
        setTimeout(() => ideas.forEach((i) => (i.fresh = false)), 1600);
      });
      return;
    }

    think(() => {
      const said: string[] = [];
      sel.forEach((i) => {
        if (!i.rounds.length) {
          // Neue Ideen haben noch keine vorbereiteten Runden: nur die Rundenzahl erhöhen.
          i.round += 1;
          said.push(`Für „${esc(i.title)}“ habe ich die Headline gekürzt und das Motiv ruhiger gesetzt.`);
          return;
        }
        const r = i.rounds[i.next % i.rounds.length];
        i.next += 1;
        i.round += 1;
        Object.assign(i.motif, r.motif);
        if (i.status === 'idee') i.status = 'arbeit';
        said.push(sel.length > 1 ? `<b>${esc(i.title)}:</b> ${esc(r.say)}` : esc(r.say));
      });
      renderGrid();
      sel.forEach((i) => flash(i.id));
      push('ai', `${said.join('<br><br>')}<span class="ib-round-note">Neue Runde liegt auf dem Board. Gefällt sie dir nicht, ist die alte einen Klick entfernt.</span>`);
    });
  };

  grid.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.ib-card');
    if (!b) return;
    const id = b.dataset.id!;
    const multi = e.metaKey || e.ctrlKey || e.shiftKey;
    if (multi) {
      if (selected.has(id)) selected.delete(id);
      else selected.add(id);
    } else if (selected.has(id) && selected.size === 1) {
      selected.clear();
    } else {
      selected.clear();
      selected.add(id);
    }
    renderGrid();
    renderCtx();
  });

  prompts.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-p]');
    if (b) ask(b.dataset.p!);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    input.value = '';
    ask(v);
  });

  renderGrid();
  renderCtx();
  push(
    'ai',
    compact
      ? 'Ich habe das Advents-Karussell gewählt. Sag mir, was sich ändern soll, oder nimm einen Vorschlag unten.'
      : 'Wähl eine Karte und sag mir, was sich ändern soll. Ohne Auswahl arbeite ich am ganzen Board.',
  );
}
