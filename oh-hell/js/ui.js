// All rendering and event wiring. Reads state from store, mutates via store.update.

import * as G from './game.js';
import * as store from './store.js';

const $ = (id) => document.getElementById(id);

// ---------- local (non-persisted) UI state ----------

// Setup screen model
let setupPlayers = [];      // [{name}]
let setupDealer = 0;

// Entry panel state:
//   null                                                → derive from game phase
//   {kind:'seq',  mode, roundIndex, pos, value}         → stepping players in bid order
//   {kind:'pause'}                                      → bids in, hand being played
//   {kind:'edit', roundIndex, playerIndex, field, value}→ editing a past cell
let entry = null;
let warnState = null; // {entered, expected} shown after tricks mismatch

// ---------- helpers ----------

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, 2600);
}

function setScreen(name) {
  document.body.dataset.screen = name;
}

function esc(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

// ---------- setup screen ----------

function initSetup() {
  const last = store.getSettings().lastPlayers;
  setupPlayers = (last && last.length ? last : ['', '', '', '']).map((name) => ({ name }));
  setupDealer = 0;
  renderSetup();
  renderResumeBanner();
}

function renderResumeBanner() {
  const saved = store.getGame();
  const banner = $('resume-banner');
  if (saved && G.phase(saved) !== 'done') {
    const i = G.currentRoundIndex(saved);
    $('resume-desc').textContent =
      `${saved.players.join(', ')} — round ${i + 1} of ${saved.rounds.length}`;
    banner.hidden = false;
  } else {
    banner.hidden = true;
  }
}

function renderSetup() {
  const list = $('player-list');
  list.innerHTML = '';
  setupPlayers.forEach((p, i) => {
    const li = document.createElement('li');
    li.className = 'player-row';
    li.innerHTML = `
      <button class="row-btn dealer-toggle" type="button" aria-pressed="${i === setupDealer}"
        aria-label="Deals first" title="Deals first">🂠</button>
      <input type="text" placeholder="Player ${i + 1}" value="${esc(p.name)}"
        autocapitalize="words" autocomplete="off" enterkeyhint="next">
      <button class="row-btn move-up" type="button" aria-label="Move up" ${i === 0 ? 'disabled' : ''}>↑</button>
      <button class="row-btn remove" type="button" aria-label="Remove">✕</button>`;
    li.querySelector('input').addEventListener('input', (e) => {
      setupPlayers[i].name = e.target.value;
      validateSetup();
    });
    li.querySelector('.dealer-toggle').addEventListener('click', () => {
      setupDealer = i;
      renderSetup();
    });
    li.querySelector('.move-up').addEventListener('click', () => {
      [setupPlayers[i - 1], setupPlayers[i]] = [setupPlayers[i], setupPlayers[i - 1]];
      if (setupDealer === i) setupDealer = i - 1;
      else if (setupDealer === i - 1) setupDealer = i;
      renderSetup();
    });
    li.querySelector('.remove').addEventListener('click', () => {
      setupPlayers.splice(i, 1);
      if (setupDealer >= setupPlayers.length) setupDealer = 0;
      renderSetup();
    });
    list.appendChild(li);
  });
  validateSetup();
}

function validSetupNames() {
  return setupPlayers.map((p) => p.name.trim()).filter(Boolean);
}

function validateSetup() {
  const names = validSetupNames();
  const n = names.length;
  const complete = n === setupPlayers.length && G.validatePlayerCount(n);
  const shape = $('game-shape');
  if (G.validatePlayerCount(n)) {
    const max = G.maxHandSize(n);
    shape.textContent = `${n} players → hands go 1…${max}…1, ${2 * max} rounds`;
  } else {
    shape.textContent = `Need ${G.MIN_PLAYERS}–${G.MAX_PLAYERS} named players`;
  }
  $('btn-start').disabled = !complete;
}

function startGame() {
  const names = validSetupNames();
  store.saveSettings({ lastPlayers: names });
  const game = G.newGame(names, Math.min(setupDealer, names.length - 1));
  entry = null;
  warnState = null;
  store.setGame(game);
  setScreen('game');
  render();
}

// ---------- entry panel state machine ----------

function ensureEntry(game) {
  if (entry) return;
  const ph = G.phase(game);
  if (ph === 'done') return;
  const i = G.currentRoundIndex(game);
  const round = game.rounds[i];
  const order = G.bidOrder(round, game.players.length);
  const arr = ph === 'bidding' ? round.bids : round.tricks;
  let pos = order.findIndex((p) => arr[p] === null);
  if (pos === -1) pos = 0;
  entry = { kind: 'seq', mode: ph === 'bidding' ? 'bid' : 'tricks', roundIndex: i, pos, value: 0 };
}

function commitSeqValue(game) {
  const round = game.rounds[entry.roundIndex];
  const order = G.bidOrder(round, game.players.length);
  const player = order[entry.pos];
  const field = entry.mode === 'bid' ? 'bids' : 'tricks';
  const roundIndex = entry.roundIndex;
  store.update((g) => {
    g.rounds[roundIndex][field][player] = entry.value;
  });
}

function advanceSeq() {
  const game = store.getGame();
  const round = game.rounds[entry.roundIndex];
  const order = G.bidOrder(round, game.players.length);
  const arr = entry.mode === 'bid' ? round.bids : round.tricks;
  const nextPos = order.findIndex((p) => arr[p] === null);

  if (nextPos !== -1) {
    entry = { ...entry, pos: nextPos, value: 0 };
    render();
    return;
  }

  if (entry.mode === 'bid') {
    entry = { kind: 'pause' };
    render();
    return;
  }

  // tricks complete → validate sum
  const warn = G.tricksSumWarning(round);
  if (warn && !warnState?.kept) {
    warnState = warn;
    entry = { ...entry, pos: entry.pos };
    render();
    return;
  }
  proceedAfterRound();
}

function proceedAfterRound() {
  warnState = null;
  entry = null;
  finishGameIfDone();
  render();
}

function finishGameIfDone() {
  const game = store.getGame();
  if (game && G.phase(game) === 'done' && !game.finishedAt) {
    store.update((g) => { g.finishedAt = Date.now(); });
    store.archiveGame(store.getGame());
    setScreen('summary');
  }
}

function stepperBounds() {
  const game = store.getGame();
  if (entry && entry.roundIndex !== undefined) {
    return { min: 0, max: game.rounds[entry.roundIndex].cards };
  }
  const i = G.currentRoundIndex(game);
  return { min: 0, max: i === null ? 0 : game.rounds[i].cards };
}

// ---------- game screen rendering ----------

function render() {
  const game = store.getGame();
  const screen = document.body.dataset.screen;
  if (screen === 'setup') { renderResumeBanner(); return; }
  if (!game) { setScreen('setup'); initSetup(); return; }
  if (screen === 'summary') { renderSummary(game); return; }

  ensureEntry(game);
  renderHeader(game);
  renderTable(game);
  renderEntry(game);
}

function renderHeader(game) {
  const i = G.currentRoundIndex(game);
  if (i === null) {
    $('round-title').textContent = 'Final scores';
    $('round-sub').textContent = `${game.rounds.length} rounds played`;
    return;
  }
  const round = game.rounds[i];
  $('round-title').textContent = `Round ${i + 1} of ${game.rounds.length}`;
  $('round-sub').textContent =
    `${round.cards} card${round.cards === 1 ? '' : 's'} · ${game.players[round.dealerIndex]} deals`;
}

function renderTable(game) {
  const n = game.players.length;
  const running = G.totals(game);
  const finalTotals = G.currentTotals(game);
  const cur = G.currentRoundIndex(game);
  const table = $('score-table');

  const nameCells = game.players
    .map((p) => `<th class="player-name">${esc(p)}</th>`).join('');
  const totalCells = finalTotals
    .map((t) => `<th class="total-cell">${t}</th>`).join('');

  const bodyRows = game.rounds.map((round, r) => {
    const isCurrent = r === cur;
    const cells = game.players.map((_, p) => {
      const bid = round.bids[p];
      const tricks = round.tricks[p];
      const score = G.roundScore(bid, tricks);
      const dealer = p === round.dealerIndex ? '<span class="dealer-dot" title="dealer">•</span> ' : '';
      const editing = entry?.kind === 'edit' && entry.roundIndex === r && entry.playerIndex === p;
      let inner;
      if (bid === null && tricks === null) {
        inner = `${dealer}<span class="bid-line">—</span>`;
      } else if (score === null) {
        inner = `${dealer}<span class="bid-line">bid ${bid ?? '?'}</span>`;
      } else {
        const made = bid === tricks;
        inner = `${dealer}<span class="bid-line">bid ${bid} · took ${tricks}</span>` +
                `<span class="pts ${made ? 'made' : ''}">${score}</span>`;
      }
      const editable = bid !== null;
      return `<td class="score-cell ${editable ? 'editable' : ''} ${editing ? 'editing' : ''} ${score === null ? 'pending' : ''}"
        data-round="${r}" data-player="${p}">${inner}</td>`;
    }).join('');
    return `<tr class="${isCurrent ? 'current-round' : ''}" data-row="${r}">
      <td class="col-round"><span class="round-label">${r + 1}</span>
        <span class="round-cards">${round.cards}🂠</span></td>${cells}</tr>`;
  }).join('');

  table.innerHTML = `
    <thead>
      <tr><th class="col-round">Rd</th>${nameCells}</tr>
      <tr class="totals-row"><th class="col-round">Σ</th>${totalCells}</tr>
    </thead>
    <tbody>${bodyRows}</tbody>`;

  // keep the current round in view
  if (cur !== null) {
    const row = table.querySelector(`tr[data-row="${cur}"]`);
    row?.scrollIntoView({ block: 'nearest' });
  }
  void running; // (running per-round totals available if a per-row total column is added later)
}

function renderEntry(game) {
  const panel = $('entry-panel');
  const phaseEl = $('entry-phase');
  const chips = $('entry-chips');
  const minus = $('btn-minus');
  const plus = $('btn-plus');
  const valueEl = $('entry-value');
  const next = $('btn-entry-next');
  const warnEl = $('entry-warning');

  panel.hidden = false;
  warnEl.hidden = true;

  const showStepper = (show) => {
    minus.hidden = plus.hidden = valueEl.hidden = !show;
  };

  if (!entry) { // game done — viewing final sheet
    phaseEl.innerHTML = `<span class="phase-tag">Done</span> Game complete`;
    chips.innerHTML = '';
    showStepper(false);
    next.textContent = 'Show results';
    return;
  }

  if (entry.kind === 'pause') {
    const i = G.currentRoundIndex(game);
    const round = game.rounds[i];
    phaseEl.innerHTML =
      `<span class="phase-tag">Bids in</span> ${G.bidsSum(round)} bid on ${round.cards} trick${round.cards === 1 ? '' : 's'} — play the hand!`;
    chips.innerHTML = '';
    showStepper(false);
    next.textContent = 'Enter tricks taken';
    return;
  }

  if (entry.kind === 'edit') {
    const round = game.rounds[entry.roundIndex];
    const name = game.players[entry.playerIndex];
    phaseEl.innerHTML = `<span class="phase-tag">Edit</span> ${esc(name)} — round ${entry.roundIndex + 1}`;
    const bid = round.bids[entry.playerIndex];
    const tricks = round.tricks[entry.playerIndex];
    chips.innerHTML = `
      <button class="chip ${entry.field === 'bid' ? 'active' : 'filled'}" data-field="bid" type="button">Bid: ${bid ?? '—'}</button>
      <button class="chip ${entry.field === 'tricks' ? 'active' : 'filled'}" data-field="tricks" type="button">Took: ${tricks ?? '—'}</button>`;
    chips.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
      commitEdit();
      const field = c.dataset.field;
      const existing = field === 'bid' ? round.bids[entry.playerIndex] : round.tricks[entry.playerIndex];
      entry = { ...entry, field, value: existing ?? 0 };
      render();
    }));
    showStepper(true);
    valueEl.textContent = entry.value;
    next.textContent = 'Done';
    return;
  }

  // seq mode
  const round = game.rounds[entry.roundIndex];
  const order = G.bidOrder(round, game.players.length);
  const isBid = entry.mode === 'bid';
  const activePlayer = order[entry.pos];
  phaseEl.innerHTML =
    `<span class="phase-tag">${isBid ? 'Bidding' : 'Tricks'}</span> ` +
    `${esc(game.players[activePlayer])} ${isBid ? 'bids…' : 'took…'}`;

  chips.innerHTML = order.map((p, pos) => {
    const v = (isBid ? round.bids : round.tricks)[p];
    const cls = pos === entry.pos ? 'active' : v !== null ? 'filled' : '';
    return `<button class="chip ${cls}" data-pos="${pos}" type="button">
      ${esc(game.players[p])}${v !== null ? ` ${v}` : ''}</button>`;
  }).join('');
  chips.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
    const pos = Number(c.dataset.pos);
    const p = order[pos];
    const existing = (isBid ? round.bids : round.tricks)[p];
    entry = { ...entry, pos, value: existing ?? 0 };
    render();
  }));

  showStepper(true);
  valueEl.textContent = entry.value;
  const lastMissing = (isBid ? round.bids : round.tricks).filter((v) => v === null).length <= 1;
  next.textContent = lastMissing && !isBid ? 'Finish round' : lastMissing ? 'Bids done' : 'Next';

  if (warnState && !isBid) {
    warnEl.hidden = false;
    $('entry-warning-text').textContent =
      `Tricks total ${warnState.entered}, but ${warnState.expected} were dealt`;
  }
}

function commitEdit() {
  const field = entry.field === 'bid' ? 'bids' : 'tricks';
  const { roundIndex, playerIndex, value } = entry;
  store.update((g) => { g.rounds[roundIndex][field][playerIndex] = value; });
}

// ---------- summary ----------

function renderSummary(game) {
  const stand = G.standings(game);
  const wins = new Set(G.winners(game));
  const winnerNames = [...wins].map((i) => game.players[i]);
  $('summary-winner').textContent = wins.size > 1
    ? `Tie: ${winnerNames.join(' & ')} 🏆`
    : `${winnerNames[0]} wins! 🏆`;

  let place = 0, prevTotal = null;
  $('summary-list').innerHTML = stand.map((s, idx) => {
    if (s.total !== prevTotal) { place = idx + 1; prevTotal = s.total; }
    const isWin = wins.has(s.playerIndex);
    return `<li class="summary-row ${isWin ? 'winner' : ''}">
      <span class="place">${place}</span>
      <span class="name">${esc(game.players[s.playerIndex])}
        <span class="made">made ${s.bidsMade} of ${game.rounds.length} bids</span></span>
      <span class="pts">${s.total}</span></li>`;
  }).join('');
}

// ---------- history ----------

function openHistory() {
  const body = $('history-body');
  const games = store.getHistory();
  if (!games.length) {
    body.innerHTML = '<p class="history-empty">No finished games yet</p>';
  } else {
    body.innerHTML = games.map((g, idx) => {
      const winnerIdxs = G.winners(g);
      const names = winnerIdxs.map((i) => g.players[i]).join(' & ');
      const when = new Date(g.finishedAt ?? g.createdAt).toLocaleDateString(undefined,
        { month: 'short', day: 'numeric', year: 'numeric' });
      return `<button class="history-item" data-idx="${idx}" type="button">
        <span><span class="who">🏆 ${esc(names)}</span>
        <span class="when">${when} · ${g.players.map(esc).join(', ')}</span></span>
        <span>${G.currentTotals(g)[winnerIdxs[0]]} pts</span></button>
        <div class="history-detail" data-detail="${idx}" hidden></div>`;
    }).join('');
    body.querySelectorAll('.history-item').forEach((el) => el.addEventListener('click', () => {
      const idx = Number(el.dataset.idx);
      const det = body.querySelector(`[data-detail="${idx}"]`);
      if (!det.hidden) { det.hidden = true; return; }
      const g = games[idx];
      det.innerHTML = `<ol class="summary-list" style="padding:8px 0 12px">${
        G.standings(g).map((s, i2) => `<li class="summary-row">
          <span class="place">${i2 + 1}</span>
          <span class="name">${esc(g.players[s.playerIndex])}</span>
          <span class="pts">${s.total}</span></li>`).join('')}</ol>`;
      det.hidden = false;
    }));
  }
  $('history-overlay').hidden = false;
}

// ---------- wiring ----------

export function init() {
  // Setup
  $('btn-add-player').addEventListener('click', () => {
    if (setupPlayers.length >= G.MAX_PLAYERS) { toast(`Max ${G.MAX_PLAYERS} players`); return; }
    setupPlayers.push({ name: '' });
    renderSetup();
    const inputs = $('player-list').querySelectorAll('input');
    inputs[inputs.length - 1]?.focus();
  });
  $('btn-start').addEventListener('click', startGame);
  $('btn-resume').addEventListener('click', () => { setScreen('game'); render(); });
  $('btn-setup-history').addEventListener('click', openHistory);

  // Entry panel
  $('btn-minus').addEventListener('click', () => {
    const { min } = stepperBounds();
    if (entry && 'value' in entry && entry.value > min) { entry.value--; render(); }
  });
  $('btn-plus').addEventListener('click', () => {
    const { max } = stepperBounds();
    if (entry && 'value' in entry && entry.value < max) { entry.value++; render(); }
  });
  $('btn-entry-next').addEventListener('click', () => {
    const game = store.getGame();
    if (!entry) { setScreen('summary'); render(); return; }        // "Show results"
    if (entry.kind === 'pause') { entry = null; render(); return; } // "Enter tricks taken"
    if (entry.kind === 'edit') {                                    // "Done"
      commitEdit();
      const r = store.getGame().rounds[entry.roundIndex];
      entry = null;
      warnState = null;
      if (G.tricksSumWarning(r)) toast('Heads up: tricks in that round don’t sum to cards dealt');
      finishGameIfDone();
      render();
      return;
    }
    commitSeqValue(game); // seq: commit then advance
    advanceSeq();
  });
  $('btn-warn-keep').addEventListener('click', () => {
    warnState = null;
    proceedAfterRound();
  });

  // Tap a cell to edit
  $('score-table').addEventListener('click', (e) => {
    const cell = e.target.closest('.score-cell.editable');
    if (!cell) return;
    const roundIndex = Number(cell.dataset.round);
    const playerIndex = Number(cell.dataset.player);
    const game = store.getGame();
    const round = game.rounds[roundIndex];
    const field = round.tricks[playerIndex] !== null ? 'tricks' : 'bid';
    const existing = field === 'tricks' ? round.tricks[playerIndex] : round.bids[playerIndex];
    entry = { kind: 'edit', roundIndex, playerIndex, field, value: existing ?? 0 };
    warnState = null;
    render();
  });

  // Menu. Abandon uses tap-again confirmation — native confirm() dialogs are
  // unreliable in standalone PWAs and sandboxed embeds.
  const abandonBtn = $('btn-menu-new');
  const disarmAbandon = () => {
    delete abandonBtn.dataset.armed;
    abandonBtn.textContent = 'Abandon & new game';
  };
  $('btn-menu').addEventListener('click', () => { disarmAbandon(); $('menu-sheet').hidden = false; });
  $('btn-menu-close').addEventListener('click', () => { $('menu-sheet').hidden = true; });
  $('btn-menu-history').addEventListener('click', () => { $('menu-sheet').hidden = true; openHistory(); });
  abandonBtn.addEventListener('click', () => {
    if (abandonBtn.dataset.armed !== '1') {
      abandonBtn.dataset.armed = '1';
      abandonBtn.textContent = 'Really abandon? Tap again';
      return;
    }
    disarmAbandon();
    $('menu-sheet').hidden = true;
    store.clearGame();
    entry = null;
    setScreen('setup');
    initSetup();
  });

  // Summary
  $('btn-view-sheet').addEventListener('click', () => { setScreen('game'); render(); });
  $('btn-rematch').addEventListener('click', () => {
    const old = store.getGame();
    const game = G.newGame(old.players, (old.firstDealerIndex + 1) % old.players.length);
    entry = null;
    warnState = null;
    store.setGame(game);
    setScreen('game');
    render();
  });
  $('btn-new-players').addEventListener('click', () => {
    store.clearGame();
    entry = null;
    setScreen('setup');
    initSetup();
  });

  // History
  $('btn-history-close').addEventListener('click', () => { $('history-overlay').hidden = true; });
  $('history-overlay').addEventListener('click', (e) => {
    if (e.target === $('history-overlay')) $('history-overlay').hidden = true;
  });

  // Boot: resume or setup
  const saved = store.loadSavedGame();
  store.subscribe(() => {});
  if (saved && G.phase(saved) !== 'done') {
    setScreen('game');
    render();
  } else {
    setScreen('setup');
    initSetup();
  }

  if (!store.storageAvailable()) {
    toast('Private browsing: scores won’t survive closing this tab');
  }
}

// Debug/e2e hook (harmless in production)
export const _debug = {
  getEntry: () => entry,
  render,
  setScreen,
};
