// Shared custom dropdown select ("Dropbox") runtime.
// Replaces native <select> across the site with a unified, accessible popover listbox.
import { onLang } from './i18n';

export type DropboxItem =
  | { type: 'group'; label: string }
  | { type?: 'option'; value: string; label: string; desc?: string };

const CHEV_SVG = `<svg class="dbx-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
const CHECK_SVG = `<svg class="dbx-chk" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>`;

let globalBound = false;
let openRoot: HTMLElement | null = null;
let uid = 0;

function esc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
}

function getOptions(root: HTMLElement): HTMLButtonElement[] {
  return [...root.querySelectorAll<HTMLButtonElement>('[data-dbx-opt]')];
}

function getBtn(root: HTMLElement): HTMLButtonElement | null {
  return root.querySelector<HTMLButtonElement>('[data-dbx-btn]');
}

function getPop(root: HTMLElement): HTMLElement | null {
  return root.querySelector<HTMLElement>('[data-dbx-pop]');
}

export function getDropboxValue(root: HTMLElement | null): string {
  if (!root) return '';
  return root.dataset.value || '';
}

export function syncDropboxLabel(root: HTMLElement) {
  const val = root.dataset.value || '';
  const opts = getOptions(root);
  let active = opts.find((o) => o.dataset.value === val) || opts[0];
  if (active && !val && active.dataset.value !== undefined) {
    root.dataset.value = active.dataset.value;
  }
  for (const o of opts) {
    const on = o === active;
    o.classList.toggle('on', on);
    o.setAttribute('aria-selected', String(on));
  }
  const valEl = root.querySelector<HTMLElement>('[data-dbx-val]');
  if (valEl && active) {
    const lblEl = active.querySelector<HTMLElement>('.dbx-ol');
    valEl.textContent = (lblEl ? lblEl.textContent : active.textContent || '').trim();
  }
}

export function setDropboxValue(root: HTMLElement, value: string, { silent = false } = {}) {
  const prev = root.dataset.value || '';
  const opts = getOptions(root);
  const hit = opts.find((o) => o.dataset.value === value);
  if (!hit) return;
  root.dataset.value = value;
  syncDropboxLabel(root);
  if (!silent && value !== prev) {
    root.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: { value } }));
  }
}

export function setDropboxOptions(root: HTMLElement, items: DropboxItem[], selectedValue?: string) {
  const pop = getPop(root);
  if (!pop) return;
  pop.innerHTML = items
    .map((item) => {
      if (item.type === 'group') {
        return `<div class="dbx-grp" role="presentation">${esc(item.label)}</div>`;
      }
      return `<button type="button" class="dbx-opt" role="option" data-dbx-opt data-value="${esc(item.value)}" aria-selected="false"><span class="dbx-ot"><span class="dbx-ol">${esc(item.label)}</span>${item.desc ? `<span class="dbx-od">${esc(item.desc)}</span>` : ''}</span>${CHECK_SVG}</button>`;
    })
    .join('');
  if (selectedValue !== undefined) root.dataset.value = selectedValue;
  syncDropboxLabel(root);
}

function positionPopover(root: HTMLElement) {
  const btn = getBtn(root);
  const pop = getPop(root);
  if (!btn || !pop) return;
  pop.classList.remove('up', 'left', 'right');
  const align = root.dataset.align || 'right';
  if (align === 'left') pop.classList.add('left');
  else if (align === 'right') pop.classList.add('right');

  const br = btn.getBoundingClientRect();
  const pr = pop.getBoundingClientRect();
  const spaceBelow = window.innerHeight - br.bottom;
  const spaceAbove = br.top;
  if (spaceBelow < Math.min(pr.height + 12, 240) && spaceAbove > spaceBelow) {
    pop.classList.add('up');
  }
  // Keep within horizontal viewport bounds
  const pr2 = pop.getBoundingClientRect();
  if (pr2.left < 8) {
    pop.classList.remove('right');
    pop.classList.add('left');
  } else if (pr2.right > window.innerWidth - 8) {
    pop.classList.remove('left');
    pop.classList.add('right');
  }
}

export function closeDropbox(root: HTMLElement | null = openRoot, refocus = false) {
  if (!root) return;
  const pop = getPop(root);
  const btn = getBtn(root);
  if (pop && !pop.hidden) {
    pop.hidden = true;
    root.classList.remove('open');
    btn?.setAttribute('aria-expanded', 'false');
    if (openRoot === root) openRoot = null;
    if (refocus) btn?.focus();
  }
}

export function openDropbox(root: HTMLElement) {
  if (openRoot && openRoot !== root) closeDropbox(openRoot, false);
  const pop = getPop(root);
  const btn = getBtn(root);
  if (!pop || !btn) return;
  pop.hidden = false;
  root.classList.add('open');
  btn.setAttribute('aria-expanded', 'true');
  openRoot = root;
  positionPopover(root);
  const opts = getOptions(root);
  const cur = opts.find((o) => o.classList.contains('on')) || opts[0];
  if (cur) {
    cur.scrollIntoView({ block: 'nearest' });
    cur.focus({ preventScroll: true });
  }
}

function bindGlobal() {
  if (globalBound) return;
  globalBound = true;

  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement | null;
    if (!t) return;

    const btn = t.closest<HTMLElement>('[data-dbx-btn]');
    if (btn) {
      const root = btn.closest<HTMLElement>('[data-dbx]');
      if (!root) return;
      if (root.classList.contains('open')) closeDropbox(root, false);
      else openDropbox(root);
      return;
    }

    const opt = t.closest<HTMLButtonElement>('[data-dbx-opt]');
    if (opt) {
      const root = opt.closest<HTMLElement>('[data-dbx]');
      if (!root) return;
      const val = opt.dataset.value ?? '';
      if (root.dataset.mode === 'menu') {
        closeDropbox(root, true);
        root.dispatchEvent(new CustomEvent('dbx-action', { bubbles: true, detail: { value: val, option: opt } }));
      } else {
        setDropboxValue(root, val);
        closeDropbox(root, true);
      }
      return;
    }

    if (openRoot && !openRoot.contains(t)) {
      closeDropbox(openRoot, false);
    }
  });

  document.addEventListener(
    'keydown',
    (e) => {
      if (!openRoot) {
        const activeBtn = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>('[data-dbx-btn]');
        if (activeBtn && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
          const root = activeBtn.closest<HTMLElement>('[data-dbx]');
          if (root) {
            e.preventDefault();
            openDropbox(root);
          }
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeDropbox(openRoot, true);
        return;
      }

      if (e.key === 'Tab') {
        closeDropbox(openRoot, false);
        return;
      }

      const opts = getOptions(openRoot);
      if (!opts.length) return;
      const curIdx = opts.indexOf(document.activeElement as HTMLButtonElement);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = opts[(curIdx + 1 + opts.length) % opts.length];
        next.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = opts[(curIdx - 1 + opts.length) % opts.length];
        prev.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        opts[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        opts[opts.length - 1].focus();
      }
    },
    true,
  );

  window.addEventListener('resize', () => {
    if (openRoot) positionPopover(openRoot);
  });

  onLang(() => {
    document.querySelectorAll<HTMLElement>('[data-dbx]').forEach((root) => {
      if (root.dataset.mode !== 'menu') syncDropboxLabel(root);
    });
  });
}

export function initDropboxes(scope: ParentNode = document) {
  bindGlobal();
  scope.querySelectorAll<HTMLElement>('[data-dbx]').forEach((root) => {
    if (root.dataset.dbxInit) return;
    root.dataset.dbxInit = '1';
    if (root.dataset.mode !== 'menu') syncDropboxLabel(root);
  });
}

export function createDropbox(opts: {
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  full?: boolean;
  compact?: boolean;
  align?: 'left' | 'right';
} = {}): HTMLElement {
  bindGlobal();
  const root = document.createElement('div');
  const popId = `dbx-pop-${++uid}`;
  root.className = ['dbx', opts.full ? 'dbx-full' : '', opts.compact ? 'dbx-compact' : ''].filter(Boolean).join(' ');
  root.dataset.dbx = '';
  root.dataset.dbxInit = '1';
  root.dataset.align = opts.align || 'left';
  if (opts.id) root.id = opts.id;

  const ariaAttr = opts.ariaLabelledBy
    ? `aria-labelledby="${esc(opts.ariaLabelledBy)}"`
    : opts.ariaLabel
      ? `aria-label="${esc(opts.ariaLabel)}"`
      : '';

  root.innerHTML = `<button type="button" class="dbx-btn" data-dbx-btn aria-haspopup="listbox" aria-expanded="false" aria-controls="${popId}" ${ariaAttr}><span class="dbx-val" data-dbx-val></span>${CHEV_SVG}</button><div id="${popId}" class="dbx-pop" role="listbox" data-dbx-pop hidden></div>`;
  return root;
}
