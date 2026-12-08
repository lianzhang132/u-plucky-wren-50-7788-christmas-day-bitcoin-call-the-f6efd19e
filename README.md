[![make.fun · u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/lianzhang132/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/lianzhang132/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

# Christmas Day Bitcoin Call

A reasoned Bitcoin price forecast for Christmas Day 2026, written for the
[make.fun bounty](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e).

## The call

> Bitcoin trades at $46,943 (8 Dec), down hard from its autumn highs near $126,000 as ETF outflows, year-end profit-taking and a stronger dollar weigh on risk assets. The drawdown has flushed leverage: funding rates are near neutral and open interest has reset, which usually steadies the market rather than deepening the slide. Into Christmas the balance is mildly constructive — seasonal year-end flows and a stabilising macro backdrop argue for a partial recovery, while thin holiday liquidity can amplify any move either way. Call: BTC closes Christmas Day at $52,000, range $47,000-$58,000, confidence 55% — a modest bounce, not a new high.

## How it works

`main.ts` (Node 22+, no dependencies) writes that single forecast line to
`/output/entry.txt` and prints it. The reasoning: BTC has corrected ~63% from
its autumn peak, leverage has been flushed out, and seasonal year-end flows
favour a partial recovery — but thin holiday liquidity keeps the range wide
and the confidence modest.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
