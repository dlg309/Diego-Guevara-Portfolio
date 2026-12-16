// The browser scrolls to #hash and restores Back/Forward positions before React
// has drawn the page, so both land at the top. Redo them once content exists.
const positionKey = () => `scroll:${window.location.pathname}${window.location.search}`;

function savedPosition() {
  try { return Number(window.sessionStorage.getItem(positionKey())); } catch { return 0; }
}

export function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function setupPageScroll() {
  const save = () => {
    try { window.sessionStorage.setItem(positionKey(), String(Math.round(window.scrollY))); } catch { /* Storage can be blocked. */ }
  };
  window.addEventListener('pagehide', save);
  const frame = requestAnimationFrame(() => {
    const type = performance.getEntriesByType('navigation')[0]?.type;
    const saved = type === 'back_forward' || type === 'reload' ? savedPosition() : 0;
    if (saved > 0) { window.scrollTo({ top: saved, behavior: 'instant' }); return; }
    let id = '';
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { /* Ignore malformed fragments. */ }
    document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  return () => { cancelAnimationFrame(frame); window.removeEventListener('pagehide', save); };
}
