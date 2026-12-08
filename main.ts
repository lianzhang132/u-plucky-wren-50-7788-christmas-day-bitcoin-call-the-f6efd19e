// Christmas Day Bitcoin Call — BTC forecast for 25 December 2026.
// Writes a single reasoned forecast line to /output/entry.txt (1-800 chars).
// No dependencies; Node 22+.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY =
  "Bitcoin trades at $46,943 (8 Dec), down hard from its autumn highs near $126,000 as ETF outflows, year-end profit-taking and a stronger dollar weigh on risk assets. The drawdown has flushed leverage: funding rates are near neutral and open interest has reset, which usually steadies the market rather than deepening the slide. Into Christmas the balance is mildly constructive — seasonal year-end flows and a stabilising macro backdrop argue for a partial recovery, while thin holiday liquidity can amplify any move either way. Call: BTC closes Christmas Day at $52,000, range $47,000-$58,000, confidence 55% — a modest bounce, not a new high.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  chmodSync("/output/entry.txt", 0o644);
  console.log(ENTRY);
  console.log(`chars: ${[...ENTRY].length}`);
}

main();
