const SEEN_KEY = 'melabagan-intro-played';

// Decided once at startup, so the opening never plays while moving between pages
let isPending = isNewVisit();

function isNewVisit() {
  const { pathname, hash } = window.location;
  if (pathname !== '/' || hash) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== '1';
  } catch {
    return false; // Without storage it would play on every page load
  }
}

/** Whether the logo opening should play on this page load. */
export const isIntroPending = () => isPending;

/** Remember that the opening was shown, until the tab is closed. */
export function markIntroSeen() {
  isPending = false;
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Nothing to do; it is not shown again until the page is reloaded
  }
}
