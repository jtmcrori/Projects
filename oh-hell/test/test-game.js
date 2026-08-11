import test from 'node:test';
import assert from 'node:assert/strict';
import {
  maxHandSize, roundSequence, buildRounds, newGame, roundScore, bidOrder,
  totals, currentTotals, currentRoundIndex, phase, tricksSumWarning,
  winners, standings, validatePlayerCount,
} from '../js/game.js';

test('maxHandSize follows floor(52/n)', () => {
  assert.equal(maxHandSize(8), 6);
  assert.equal(maxHandSize(6), 8);
  assert.equal(maxHandSize(4), 13);
  assert.equal(maxHandSize(5), 10);
  assert.equal(maxHandSize(3), 17);
});

test('round sequence goes 1..max, max..1 (max twice)', () => {
  const seq = roundSequence(8); // max 6
  assert.deepEqual(seq, [1, 2, 3, 4, 5, 6, 6, 5, 4, 3, 2, 1]);
  assert.equal(seq.length, 12);
  assert.equal(roundSequence(6).length, 16); // max 8 → 16 rounds
  assert.equal(roundSequence(4).length, 26); // max 13 → 26 rounds
});

test('validatePlayerCount enforces 3-10', () => {
  assert.equal(validatePlayerCount(2), false);
  assert.equal(validatePlayerCount(3), true);
  assert.equal(validatePlayerCount(10), true);
  assert.equal(validatePlayerCount(11), false);
  assert.equal(validatePlayerCount(4.5), false);
});

test('dealer rotates clockwise each round', () => {
  const rounds = buildRounds(4, 2);
  assert.equal(rounds[0].dealerIndex, 2);
  assert.equal(rounds[1].dealerIndex, 3);
  assert.equal(rounds[2].dealerIndex, 0);
  assert.equal(rounds[3].dealerIndex, 1);
  assert.equal(rounds[4].dealerIndex, 2);
});

test('bid order: left of dealer first, dealer last', () => {
  const round = { dealerIndex: 1 };
  assert.deepEqual(bidOrder(round, 4), [2, 3, 0, 1]);
  assert.deepEqual(bidOrder({ dealerIndex: 3 }, 4), [0, 1, 2, 3]);
});

test('scoring: tricks taken, +10 bonus for exact bid', () => {
  assert.equal(roundScore(1, 1), 11); // made bet
  assert.equal(roundScore(1, 2), 2);  // missed, keeps trick points
  assert.equal(roundScore(0, 0), 10); // made a zero bet
  assert.equal(roundScore(2, 0), 0);  // missed with nothing
  assert.equal(roundScore(null, 1), null);
  assert.equal(roundScore(1, null), null);
});

test('totals accumulate only completed entries and re-derive after edits', () => {
  const game = newGame(['A', 'B', 'C', 'D'], 0);
  game.rounds[0].bids = [0, 1, 0, 0];
  game.rounds[0].tricks = [0, 1, 0, 0];
  // A made 0 → 10; B made 1 → 11; C made 0 → 10; D made 0 → 10
  assert.deepEqual(currentTotals(game), [10, 11, 10, 10]);
  // Edit round 1: D actually took the trick, B got none
  game.rounds[0].tricks = [0, 0, 0, 1];
  assert.deepEqual(currentTotals(game), [10, 0, 10, 1]);
});

test('phase and currentRoundIndex derive from nulls', () => {
  const game = newGame(['A', 'B', 'C'], 0);
  assert.equal(phase(game), 'bidding');
  assert.equal(currentRoundIndex(game), 0);
  game.rounds[0].bids = [0, 1, 0];
  assert.equal(phase(game), 'tricks');
  game.rounds[0].tricks = [0, 1, 0];
  assert.equal(currentRoundIndex(game), 1);
  // complete every round → done
  for (const r of game.rounds) {
    r.bids = r.bids.map(() => 0);
    r.tricks = r.tricks.map(() => 0);
    r.tricks[0] = r.cards; // player A takes everything
  }
  assert.equal(phase(game), 'done');
  assert.equal(currentRoundIndex(game), null);
});

test('tricksSumWarning fires only on mismatch with all tricks entered', () => {
  const round = { cards: 3, tricks: [1, 1, null], bids: [1, 1, 1] };
  assert.equal(tricksSumWarning(round), null); // incomplete → no warning
  round.tricks = [1, 1, 0];
  assert.deepEqual(tricksSumWarning(round), { entered: 2, expected: 3 });
  round.tricks = [1, 1, 1];
  assert.equal(tricksSumWarning(round), null);
});

test('winners handles ties; standings sorted with bidsMade', () => {
  const game = newGame(['A', 'B', 'C'], 0);
  game.rounds[0].bids = [1, 0, 0];
  game.rounds[0].tricks = [1, 0, 0];  // A 11, B 10, C 10
  game.rounds[1].bids = [0, 1, 1];
  game.rounds[1].tricks = [0, 1, 1];  // A 21, B 21, C 21 → three-way tie
  assert.deepEqual(winners(game), [0, 1, 2]);
  game.rounds[2].bids = [0, 3, 0];
  game.rounds[2].tricks = [0, 3, 0];  // B pulls ahead: A 31, B 34, C 31
  assert.deepEqual(winners(game), [1]);
  const s = standings(game);
  assert.equal(s[0].playerIndex, 1);
  assert.equal(s[0].total, 34);
  assert.equal(s[0].bidsMade, 3);
});

test('newGame rejects invalid player counts', () => {
  assert.throws(() => newGame(['A', 'B'], 0));
  assert.doesNotThrow(() => newGame(['A', 'B', 'C'], 0));
});
