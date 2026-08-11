// End-to-end smoke test. Run from repo root with the app served at :8080:
//   python3 -m http.server 8080 -d oh-hell &
//   node oh-hell/test/e2e.mjs [/path/to/playwright-module-dir] [screenshot-dir]
// Requires the `playwright` npm package (path can be passed as argv[2]).

import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import path from 'node:path';

const pwDir = process.argv[2] ?? process.cwd();
const shotDir = process.argv[3] ?? '.';
const require = createRequire(path.join(pwDir, 'noop.js'));
const { chromium, devices } = require('playwright');

const BASE = process.env.OHHELL_URL ?? 'http://127.0.0.1:8080/';
const iphone = devices['iPhone 14'];

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? undefined,
  args: ['--no-sandbox'],
});

async function newPhonePage(context) {
  const page = await context.newPage();
  page.on('pageerror', (e) => { throw new Error(`Page error: ${e.message}`); });
  return page;
}

const context = await browser.newContext({ ...iphone });
const page = await newPhonePage(context);
await page.goto(BASE);

// ---------- setup: 4 players ----------
const names = ['Tyler', 'Mom', 'Dad', 'Sis'];
// default template has 4 rows
for (let i = 0; i < 4; i++) {
  await page.locator('.player-row input').nth(i).fill(names[i]);
}
await page.locator('.player-row .dealer-toggle').nth(0).click(); // Tyler deals first
await assert.doesNotReject(page.waitForSelector('#btn-start:not([disabled])', { timeout: 3000 }));
const shape = await page.locator('#game-shape').textContent();
assert.match(shape, /4 players → hands go 1…13…1, 26 rounds/);
await page.locator('#btn-start').click();

// ---------- game: 26 rounds exist ----------
await page.waitForSelector('body[data-screen="game"]');
assert.equal(await page.locator('#score-table tbody tr').count(), 26);
assert.match(await page.locator('#round-title').textContent(), /Round 1 of 26/);
assert.match(await page.locator('#round-sub').textContent(), /1 card · Tyler deals/);

// ---------- round 1 bidding: order starts left of dealer (Mom) ----------
let phaseText = await page.locator('#entry-phase').textContent();
assert.match(phaseText, /Mom bids/);
const chipTexts = await page.locator('#entry-chips .chip').allTextContents();
assert.match(chipTexts[0].trim(), /^Mom/);
assert.match(chipTexts[3].trim(), /^Tyler/); // dealer bids last

// Mom bids 1, Dad 0, Sis 0, Tyler 1
const bidSeq = [1, 0, 0, 1];
for (const bid of bidSeq) {
  for (let i = 0; i < bid; i++) await page.locator('#btn-plus').click();
  await page.locator('#btn-entry-next').click();
}
// pause state
assert.match(await page.locator('#entry-phase').textContent(), /Bids in/);
await page.locator('#btn-entry-next').click(); // Enter tricks taken

// ---------- tricks with a sum mismatch first ----------
assert.match(await page.locator('#entry-phase').textContent(), /Mom took/);
// Enter 0 for everyone (sums to 0, expected 1) → warning
for (let i = 0; i < 4; i++) await page.locator('#btn-entry-next').click();
await page.waitForSelector('#entry-warning:not([hidden])');
assert.match(await page.locator('#entry-warning-text').textContent(), /total 0.*1 were dealt/);

// Fix it: Mom actually took the trick (made her bid of 1)
await page.locator('#entry-chips .chip', { hasText: 'Mom' }).click();
await page.locator('#btn-plus').click();
await page.locator('#btn-entry-next').click();

// Round 2 should now be live. Columns are seating order (Tyler, Mom, Dad, Sis):
// Tyler 0 (bid 1, took 0), Mom 11 (bid 1, took 1), Dad 10, Sis 10.
await page.waitForFunction(() =>
  document.querySelector('#round-title').textContent.includes('Round 2 of 26'));
const r1cells = await page.locator('#score-table tbody tr').nth(0).locator('.pts').allTextContents();
assert.deepEqual(r1cells, ['0', '11', '10', '10']);
// header order is Tyler, Mom, Dad, Sis → totals 0, 11, 10, 10
let totalsRow = await page.locator('.totals-row th:not(.col-round)').allTextContents();
assert.deepEqual(totalsRow, ['0', '11', '10', '10']);

// ---------- reload mid-game resumes ----------
await page.reload();
await page.waitForSelector('body[data-screen="game"]');
assert.match(await page.locator('#round-title').textContent(), /Round 2 of 26/);
totalsRow = await page.locator('.totals-row th:not(.col-round)').allTextContents();
assert.deepEqual(totalsRow, ['0', '11', '10', '10']);

// ---------- edit a past cell: Tyler round 1 took 1 (missed bid → made bid) ----------
await page.locator('td[data-round="0"][data-player="0"]').click();
assert.match(await page.locator('#entry-phase').textContent(), /Edit.*Tyler.*round 1/);
await page.locator('#btn-plus').click(); // tricks 0 → 1
await page.locator('#btn-entry-next').click(); // Done
totalsRow = await page.locator('.totals-row th:not(.col-round)').allTextContents();
assert.deepEqual(totalsRow, ['11', '11', '10', '10']); // Tyler now 11 too

// ---------- no horizontal page overflow at iPhone width ----------
const overflow = await page.evaluate(() =>
  document.documentElement.scrollWidth - document.documentElement.clientWidth);
assert.ok(overflow <= 0, `page overflows horizontally by ${overflow}px`);

await page.screenshot({ path: path.join(shotDir, 'shot-iphone-game.png') });

// ---------- fast-forward to the end via debug hook, then finish last round in the UI ----------
await page.evaluate(() => {
  const { store } = window.__ohhell;
  store.update((g) => {
    for (let r = 1; r < g.rounds.length - 1; r++) {
      const round = g.rounds[r];
      round.bids = round.bids.map(() => 0);
      round.tricks = round.tricks.map((_, p) => (p === 0 ? round.cards : 0));
      round.bids[0] = round.cards; // Tyler bids and takes everything
    }
  });
});
await page.reload();
await page.waitForSelector('body[data-screen="game"]');
assert.match(await page.locator('#round-title').textContent(), /Round 26 of 26/);

// Last round (1 card): everyone bids 0, Sis takes the trick
for (let i = 0; i < 4; i++) await page.locator('#btn-entry-next').click(); // bids 0
await page.locator('#btn-entry-next').click(); // leave pause
// tricks: order for round 26 — find Sis's chip and give her 1
await page.locator('#entry-chips .chip', { hasText: 'Sis' }).click();
await page.locator('#btn-plus').click();
await page.locator('#btn-entry-next').click();
// fill remaining players with 0 until round completes
for (let i = 0; i < 4; i++) {
  const done = await page.evaluate(() => document.body.dataset.screen === 'summary');
  if (done) break;
  await page.locator('#btn-entry-next').click();
}

// ---------- summary ----------
await page.waitForSelector('body[data-screen="summary"]');
const winnerText = await page.locator('#summary-winner').textContent();
assert.match(winnerText, /Tyler wins/);
const firstRow = await page.locator('.summary-row').first().textContent();
assert.match(firstRow, /Tyler/);
await page.screenshot({ path: path.join(shotDir, 'shot-iphone-summary.png') });

// history got archived
await page.locator('#btn-view-sheet').click();
await page.waitForSelector('body[data-screen="game"]');
await page.locator('#btn-menu').click();
await page.locator('#btn-menu-history').click();
await page.waitForSelector('#history-overlay:not([hidden])');
assert.equal(await page.locator('.history-item').count(), 1);
assert.match(await page.locator('.history-item .who').textContent(), /Tyler/);
await page.screenshot({ path: path.join(shotDir, 'shot-iphone-history.png') });

await context.close();

// ---------- iPad viewport render ----------
const ipad = await browser.newContext({ ...devices['iPad Pro 11'] });
const page2 = await newPhonePage(ipad);
await page2.goto(BASE);
for (let i = 0; i < 4; i++) {
  await page2.locator('.player-row input').nth(i).fill(names[i]);
}
await page2.locator('#btn-start').click();
await page2.waitForSelector('body[data-screen="game"]');
await page2.screenshot({ path: path.join(shotDir, 'shot-ipad-game.png') });
await ipad.close();

await browser.close();
console.log('E2E: all assertions passed');
