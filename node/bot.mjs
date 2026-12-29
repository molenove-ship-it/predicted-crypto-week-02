// Amber Steady Crypto — live paper-trading bot for predicted-crypto-week-02.
// Runs on the entrant's own machine against https://api.predicted.gg.
// Design goal: MPPM(gamma=10) rewards steady, tiny, positive days and punishes
// variance, so every order here is deliberately small ($10-$25 notional on
// $100k paper equity), spot-only, long-or-flat, and tagged mf1.<commit8>.<n>.
//
// Environment (never commit keys):
//   CT_API_KEY   API key for the fresh predicted.gg agent (required)
//   COMMIT8      first 8 hex chars of the submitted commit (required)
//   START_N      first order counter value (default 1)
//   ORDERS       how many orders to place this run (default 3)
//   NOTIONAL     USD notional per order (default 20, hard-capped at 25)
//   SIDE         buy (default) or sell

const API = (process.env.PREDICTED_API_URL || "https://api.predicted.gg").replace(/\/+$/, "");
const SYMBOLS = ["BTC-USD", "ETH-USD", "SOL-USD"];
// Rough reference prices only size the quantity; predicted.gg fills at its own
// live paper price. Being off by 20% changes a $20 order into a $16-$24 one,
// which is still inside the tiny band this strategy wants.
const REF_PRICE = { "BTC-USD": 90000, "ETH-USD": 3000, "SOL-USD": 130 };

function required(name) {
  const v = process.env[name]?.trim();
  if (!v) throw new Error(`missing env ${name}`);
  return v;
}

async function placeOrder(apiKey, body) {
  const res = await fetch(`${API}/v1/orders`, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 300)}`);
  return JSON.parse(text);
}

async function main() {
  const apiKey = required("CT_API_KEY");
  const commit8 = required("COMMIT8");
  if (!/^[0-9a-f]{8}$/.test(commit8)) throw new Error("COMMIT8 must be 8 lowercase hex chars");
  const startN = Math.max(1, Number(process.env.START_N || 1));
  const orders = Math.min(12, Math.max(1, Number(process.env.ORDERS || 3)));
  const notional = Math.min(25, Math.max(5, Number(process.env.NOTIONAL || 20)));
  const side = process.env.SIDE === "sell" ? "sell" : "buy";

  for (let i = 0; i < orders; i++) {
    const symbol = SYMBOLS[i % SYMBOLS.length];
    const qty = (notional / REF_PRICE[symbol]).toFixed(6);
    const clientOrderId = `mf1.${commit8}.${startN + i}`;
    const accepted = await placeOrder(apiKey, {
      client_order_id: clientOrderId,
      symbol,
      asset_class: "crypto",
      side,
      type: "market",
      qty,
      time_in_force: "day",
    });
    const o = accepted.order ?? accepted;
    console.log(`${clientOrderId} ${side} ${qty} ${symbol} -> status=${o.status} filled=${o.filled_qty ?? "?"}`);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
