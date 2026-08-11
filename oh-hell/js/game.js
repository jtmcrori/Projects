// Pure game logic for Oh Hell — no DOM, no storage. Unit-tested in test/test-game.js.

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 10;
export const DECK_SIZE = 52;
export const BONUS = 10;

export function validatePlayerCount(n) {
  return Number.isInteger(n) && n >= MIN_PLAYERS && n <= MAX_PLAYERS;
}

export function maxHandSize(playerCount) {
  return Math.floor(DECK_SIZE / playerCount);
}

// Card counts per round: 1..max, then max..1 (max is played twice).
export function roundSequence(playerCount) {
  const max = maxHandSize(playerCount);
  const up = [];
  for (let c = 1; c <= max; c++) up.push(c);
  const down = [...up].reverse();
  return [...up, ...down];
}

export function buildRounds(playerCount, firstDealerIndex) {
  return roundSequence(playerCount).map((cards, i) => ({
    cards,
    dealerIndex: (firstDealerIndex + i) % playerCount,
    bids: Array(playerCount).fill(null),
    tricks: Array(playerCount).fill(null),
  }));
}

export function newGame(players, firstDealerIndex) {
  if (!validatePlayerCount(players.length)) {
    throw new Error(`Player count must be ${MIN_PLAYERS}-${MAX_PLAYERS}`);
  }
  return {
    schemaVersion: 1,
    id: `g_${Date.now()}`,
    createdAt: Date.now(),
    players: [...players],
    firstDealerIndex,
    rounds: buildRounds(players.length, firstDealerIndex),
    finishedAt: null,
  };
}

export function roundScore(bid, tricks) {
  if (bid === null || tricks === null) return null;
  return tricks + (tricks === bid ? BONUS : 0);
}

// Seat order for bidding/entry: left of dealer first, clockwise, dealer last.
export function bidOrder(round, playerCount) {
  const order = [];
  for (let i = 1; i <= playerCount; i++) {
    order.push((round.dealerIndex + i) % playerCount);
  }
  return order;
}

// Running totals: totals[r][p] = player p's cumulative score through round r
// (only rounds with complete tricks contribute).
export function totals(game) {
  const n = game.players.length;
  const running = [];
  let acc = Array(n).fill(0);
  for (const round of game.rounds) {
    acc = acc.map((t, p) => {
      const s = roundScore(round.bids[p], round.tricks[p]);
      return t + (s ?? 0);
    });
    running.push([...acc]);
  }
  return running;
}

export function currentTotals(game) {
  const running = totals(game);
  return running.length ? running[running.length - 1] : Array(game.players.length).fill(0);
}

export function roundComplete(round) {
  return round.tricks.every((t) => t !== null) && round.bids.every((b) => b !== null);
}

// First round that still needs input; null when the game is over.
export function currentRoundIndex(game) {
  const i = game.rounds.findIndex((r) => !roundComplete(r));
  return i === -1 ? null : i;
}

// "bidding" | "tricks" for the current round, or "done" for the whole game.
export function phase(game) {
  const i = currentRoundIndex(game);
  if (i === null) return 'done';
  const r = game.rounds[i];
  return r.bids.some((b) => b === null) ? 'bidding' : 'tricks';
}

// Warning (not an error) when entered tricks don't sum to cards dealt.
export function tricksSumWarning(round) {
  if (round.tricks.some((t) => t === null)) return null;
  const sum = round.tricks.reduce((a, b) => a + b, 0);
  return sum === round.cards ? null : { entered: sum, expected: round.cards };
}

export function bidsSum(round) {
  return round.bids.reduce((a, b) => a + (b ?? 0), 0);
}

// Indexes of the top-scoring player(s) — more than one on a tie.
export function winners(game) {
  const finals = currentTotals(game);
  const top = Math.max(...finals);
  return finals.map((t, i) => (t === top ? i : -1)).filter((i) => i !== -1);
}

// Standings sorted by score desc: [{playerIndex, total, bidsMade}]
export function standings(game) {
  const finals = currentTotals(game);
  return game.players
    .map((_, p) => ({
      playerIndex: p,
      total: finals[p],
      bidsMade: game.rounds.filter(
        (r) => r.bids[p] !== null && r.tricks[p] !== null && r.bids[p] === r.tricks[p]
      ).length,
    }))
    .sort((a, b) => b.total - a.total);
}
