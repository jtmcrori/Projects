import * as ui from './ui.js';
import * as store from './store.js';
import * as game from './game.js';

ui.init();

// Debug hook for automated tests; not used by the app itself.
window.__ohhell = { store, game, ui };

// Offline support — skip on file:// where service workers are unavailable.
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => { /* offline-only feature */ });
  });
}
