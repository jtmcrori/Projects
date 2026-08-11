# Oh Hell Scorekeeper

A phone-friendly score sheet for the card game **Oh Hell** — built for iPhone and iPad, installable to the home screen, and fully usable offline. No build step, no dependencies: plain HTML, CSS, and JavaScript.

## The game it scores

- Standard 52-card deck, 3–10 players. Max hand size is `52 ÷ players` rounded down (8 players → 6 cards, 6 players → 8).
- Hands go 1, 2, 3 … up to the max, the max is played twice, then back down … 3, 2, 1.
- Before each round every player bids the tricks they'll take: the player left of the dealer bids first, going clockwise, dealer last. The deal rotates clockwise.
- Scoring: **1 point per trick taken, +10 bonus for exactly making your bid.** Bid 1 and take 2 → 2 points; bid 1 and take 1 → 11 points.

## Using it

1. **Setup** — enter player names in seating order (clockwise) and tap 🂠 next to whoever deals first.
2. **Per round** — the app walks you through bids in the proper bidding order with big +/− buttons, tells you when bids are in, then collects tricks taken the same way after the hand is played. Scores and running totals compute automatically.
3. If entered tricks don't add up to the cards dealt, you get a warning — fix it or keep it anyway.
4. Tap any filled-in cell to correct a past bid or trick count; every total recalculates instantly.
5. A game in progress survives closing the app; finished games land in **Past games**.

## Running it

Any static file server works:

```sh
python3 -m http.server 8080 -d oh-hell
# then open http://localhost:8080/
```

Or publish the `oh-hell/` directory with GitHub Pages (Settings → Pages). All paths are relative, so serving from a subpath works.

### Install on iPhone/iPad

Open the page in Safari → Share → **Add to Home Screen**. It launches full-screen like a native app and works with no connection once loaded.

## Development

```sh
node --test oh-hell/test/test-game.js     # unit tests for the game logic

# end-to-end test (needs the playwright npm package and Chromium):
python3 -m http.server 8080 -d oh-hell &
node oh-hell/test/e2e.mjs /path/to/dir-containing-node_modules /tmp/shots
```

Layout:

- `js/game.js` — pure rules/scoring logic (no DOM), unit-tested
- `js/store.js` — state + `localStorage` persistence and game history
- `js/ui.js` — screens, score table, entry panel
- `sw.js` — offline cache. **Bump `CACHE_NAME` when releasing changes** so installed apps pick them up.
