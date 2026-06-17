---
sources: [summaries/factorminer-alpha-discovery-c673c7d7.md, summaries/backtest-implementation-risk-660890a5.md, summaries/strategy-decay-risk-9bb99852.md]
brief: Erosion of a strategy's edge as market regimes and conditions change.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Strategy Decay

Strategy decay is the gradual erosion of a trading or investing strategy’s effectiveness as market conditions evolve. A system can continue to look strong in backtests or over long samples while silently losing edge in live use because the relationships it depends on become weaker, more crowded, or less stable.

## What it means

Strategy decay is not the same as ordinary drawdown or short-term underperformance. It is a **structural fragility**: the strategy’s expected behavior changes because the environment that supported it has shifted.

Common drivers include:

- regime change in price behavior, volatility, or correlations
- alpha compression from crowding or competition
- weakening of the economic, behavioral, or statistical relationships the strategy exploits
- implementation slippage that grows as the edge becomes smaller

## Why it matters

Traditional risk measures focus on how much a strategy can lose in a given period. Strategy decay asks a different question: **does the strategy still work when the market changes?**

That makes it especially important for systematic approaches such as:

- trend following
- mean reversion
- factor investing
- ranking and signal-driven systems
- regime-sensitive allocation models

A strategy with attractive long-term average performance may still be fragile if it performs poorly in one or more regimes.

## Relationship to minimum regime performance

The source document [[summaries/strategy-decay-risk-9bb99852]] introduces **minimum regime performance (MRP)** as a way to quantify strategy decay.

MRP measures the lowest realized risk-adjusted return across historical regimes. In that framing:

- strong average returns do not guarantee resilience
- the worst regime matters as a lower bound on robustness
- strategy decay becomes measurable rather than purely qualitative

This makes MRP a useful diagnostic for detecting [[concepts/portfolio-fragility]] and comparing the durability of different [[concepts/factor-investing]] or systematic strategies.

## How to think about it

A practical way to interpret strategy decay is:

1. Identify the market regimes a strategy has experienced.
2. Measure how the strategy behaved in each regime.
3. Compare its best and worst regime performance.
4. Judge whether the strategy’s edge is persistent or fragile.

If performance collapses in certain regimes, the strategy may still be profitable overall but is likely more vulnerable to future regime shifts.

## Related concepts

- [[concepts/regime-analysis]]
- [[concepts/risk-adjusted-return]]
- [[concepts/factor-investing]]
- [[concepts/portfolio-fragility]]
- [[concepts/market-risk]]
- [[concepts/liquidity-risk]]

## In the source document

The paper argues that strategy decay is a distinct form of risk that conventional volatility and drawdown metrics miss. It frames minimum regime performance as a lower-bound measure of robustness and shows that higher long-term Sharpe ratios do not necessarily imply stronger resilience across regimes.

See also: [[summaries/backtest-implementation-risk-660890a5]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0010__alphaeval-a-comprehensive-and-efficient-evaluation-framework-for-formula-alpha-m]]

See also: [[summaries/factorminer-alpha-discovery-c673c7d7]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0055__a-novel-dynamic-asset-allocation-system-using-feature-saliency-hidden-markov-mod]]