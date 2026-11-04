export const $ = (s, r = document) => r.querySelector(s);
export const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
};
export const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u || ''; } };
export function normalizeUrl(s) {
  s = (s || '').trim();
  if (!s) return '';
  if (/^(https?|ftp|file|chrome|edge|brave|about|vivaldi|chrome-extension):/i.test(s)) return s;
  return 'https://' + s;
}
export const svg = (inner, size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
export const ICON = {
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/>',
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
};

// Closes a modal <dialog> when the user clicks the dark backdrop around it.
// The press AND the release must both happen on the backdrop. A plain 'click' listener is not enough: if you press inside a
// text field and release the mouse outside the window (e.g. while selecting text), the browser reports the click on the dialog
// itself - the nearest common ancestor - and the dialog would close. The dialog's own padding does not count as backdrop either.
const backdropDone = new WeakSet();
export function closeOnBackdrop(dlg) {
  if (backdropDone.has(dlg)) return;
  backdropDone.add(dlg);
  const onBackdrop = (e) => {
    if (e.target !== dlg) return false;
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let downOn = false, upOn = false;
  dlg.addEventListener('pointerdown', (e) => { downOn = onBackdrop(e); upOn = false; }, true);
  dlg.addEventListener('pointerup', (e) => { upOn = onBackdrop(e); }, true);
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg && downOn && upOn) dlg.close();
    downOn = upOn = false;
  });
}
