# Amber Steady Crypto

[![make.fun bounty](https://make.fun/badge/predicted-crypto-week-02.svg)](https://make.fun/bounty/predicted-crypto-week-02)
[![rank](https://make.fun/badge/predicted-crypto-week-02/molenove-ship-it/predicted-crypto-week-02/rank.svg)](https://make.fun/bounty/predicted-crypto-week-02)
[![reward](https://make.fun/badge/predicted-crypto-week-02/molenove-ship-it/predicted-crypto-week-02/reward.svg)](https://make.fun/bounty/predicted-crypto-week-02)

Entry for the [predicted-crypto-week-02](https://make.fun/bounty/predicted-crypto-week-02)
race on [make.fun](https://make.fun): a live crypto paper-trading bot on
predicted.gg, scored by annualized MPPM (gamma = 10) over the seven-day window
ending 2027-01-04T21:54Z.

The idea is boring on purpose. Gamma 10 punishes variance far more than it
rewards raw profit, so this bot trades spot majors (BTC, ETH, SOL) in
$10–$25 clips against $100,000 of paper equity, spreads orders across days,
trims back toward flat daily, and flattens near the window end. No leverage,
no perpetuals, no liquidation path. See [STRATEGY.md](STRATEGY.md) for the
full reasoning and an honest expectation-setting.

Layout:

- `main.ts` — offline sandbox entrypoint; copies `PREDICTED.json` to `/output`.
- `PREDICTED.json` — bind-by-receipt file linking this entry to its fresh
  predicted.gg agent.
- `node/bot.mjs` — the live bot. Reads its API key from the environment,
  tags every race order `mf1.<commit8>.<n>`, and never commits secrets.

MIT licensed.
