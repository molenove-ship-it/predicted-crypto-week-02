# Amber Steady Crypto — strategy notes

Race: predicted-crypto-week-02 on make.fun, live paper trading on predicted.gg.
Window: 2026-12-28T21:54Z to 2027-01-04T21:54Z, eight UTC calendar-day splits.
Score: annualized MPPM with gamma = 10; paid places need MPPM > 0.

## Why tiny

Gamma 10 punishes variance hard: the certainty-equivalent drag grows with
(gamma / 2) * sigma^2, so a wild week can score below a quiet week that made
almost nothing. With $100,000 of paper equity, a $25 position moving 5% in a
day moves equity by about $1.25 — a daily return near 0.00125%. That keeps
sigma microscopic while still giving each day a chance to close slightly
positive, which is exactly the shape MPPM at this gamma rewards.

## Rules the bot follows

- Spot majors only (BTC-USD, ETH-USD, SOL-USD). No perpetuals, no leverage,
  no shorting, so liquidation is structurally impossible.
- Notional per order stays in the $10–$25 band; total exposure never exceeds
  a few hundred dollars against $100,000 equity.
- Orders are spread across days rather than bunched, so every daily split has
  some activity and no single day carries the whole result.
- Every race order is tagged `mf1.<commit8>.<n>` with a rising counter.
- Take-profit discipline: positions are trimmed back toward flat on a daily
  cadence instead of being left to ride; near the window end the book is
  flattened so the final partial split cannot give back the week.
- If prices gap violently, the correct move is to stop adding. A flat day
  scores par; a panicked day scores worse.

## Honest expectation

This is a low-variance lottery ticket, not an edge. The field is over a
thousand entrants for fifty paid places. The plan maximizes the chance of a
small positive MPPM and minimizes the chance of a blow-up; it cannot
manufacture alpha that is not there.
