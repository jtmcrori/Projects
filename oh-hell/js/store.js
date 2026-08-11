// State container + persistence. All mutations go through update(); the UI
// re-renders on every change via the subscribed listener.

const KEY_GAME = 'ohhell.currentGame';
const KEY_HISTORY = 'ohhell.history';
const KEY_SETTINGS = 'ohhell.settings';
const HISTORY_CAP = 50;
const SCHEMA_VERSION = 1;

let storageOk = true;

function read(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    storageOk = false;
  }
}

export function storageAvailable() {
  try {
    localStorage.setItem('ohhell.__t', '1');
    localStorage.removeItem('ohhell.__t');
    return storageOk;
  } catch {
    return false;
  }
}

let game = null;
let listener = null;

export function subscribe(fn) {
  listener = fn;
}

export function getGame() {
  return game;
}

// State is a few KB and mutations happen at most a few times a minute, so a
// synchronous write per change is cheap — and iOS can kill a backgrounded PWA
// at any moment, so deferred writes risk losing the latest entry.
function save() {
  write(KEY_GAME, game);
}

export function setGame(next) {
  game = next;
  save();
  if (listener) listener(game);
}

export function update(fn) {
  if (!game) return;
  fn(game);
  save();
  if (listener) listener(game);
}

export function loadSavedGame() {
  const saved = read(KEY_GAME);
  if (saved && saved.schemaVersion === SCHEMA_VERSION && Array.isArray(saved.players)) {
    game = saved;
    return game;
  }
  return null;
}

export function clearGame() {
  game = null;
  write(KEY_GAME, null);
  if (listener) listener(null);
}

export function archiveGame(finished) {
  const history = read(KEY_HISTORY) ?? [];
  if (!history.some((g) => g.id === finished.id)) {
    history.unshift(finished);
    write(KEY_HISTORY, history.slice(0, HISTORY_CAP));
  }
}

export function getHistory() {
  return read(KEY_HISTORY) ?? [];
}

export function getSettings() {
  return read(KEY_SETTINGS) ?? {};
}

export function saveSettings(patch) {
  write(KEY_SETTINGS, { ...getSettings(), ...patch });
}
