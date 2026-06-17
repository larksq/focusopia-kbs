---
sources: [summaries/backtest-implementation-risk-660890a5.md, summaries/strategy-decay-risk-9bb99852.md]
brief: The worst regime-specific risk-adjusted performance of a strategy.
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

# Minimum Regime Performance

**Minimum regime performance (MRP)** is a durability metric for systematic strategies that measures the **lowest realized risk-adjusted return** across distinct historical market regimes. It is designed to answer a different question from average performance metrics: not “How good is the strategy overall?” but “How badly does it perform when the regime is unfavorable?”

## What MRP captures

MRP is a lower-bound measure of a strategy’s robustness. It reflects how strategy quality holds up when:

- market relationships weaken,
- alpha becomes crowded or compressed,
- the dominant regime changes,
- or the strategy’s historical edge stops working.

In this sense, MRP is closely tied to [[concepts/regime-analysis]] and [[concepts/strategy-decay]].

## Why it matters

Traditional risk measures such as volatility and drawdown focus on the magnitude of losses, but they do not directly measure **structural fragility**. MRP fills that gap by highlighting the weakest regime in a strategy’s history. This makes it especially useful for evaluating systematic approaches where performance can vary sharply across environments.

The concept is highlighted in the source document [[summaries/strategy-decay-risk-9bb99852]], which argues that MRP provides a practical diagnostic for identifying [[concepts/portfolio-fragility]] and managing [[concepts/market-risk]] beyond conventional measures.

## Core interpretation

A strategy with a strong long-term Sharpe ratio may still have a low MRP if it experiences a severe deterioration in one or more regimes. Conversely, a strategy with a more modest average profile may be more durable if its worst-regime performance remains relatively stable.

That makes MRP useful for distinguishing between:

- **efficiency**: how much risk-adjusted return a strategy delivers on average,
- **resilience**: how well it survives adverse regimes.

## Related ideas

- [[concepts/risk-adjusted-return]] — MRP is based on risk-adjusted performance, not raw return.
- [[concepts/factor-investing]] — MRP can be applied to factor strategies and ranking systems.
- [[concepts/portfolio-fragility]] — MRP measures a form of fragility that appears under regime stress.
- [[concepts/market-regime]] — the regime structure determines which performance becomes the minimum.

## Practical use

MRP can help investors and researchers:

- compare systematic strategies on a durability basis,
- identify strategies that are overly dependent on one favorable regime,
- detect strategy-decay risk early,
- and complement traditional performance and risk statistics.

## Summary

Minimum regime performance is a simple but powerful concept: it measures the **worst regime-specific risk-adjusted outcome** of a strategy and uses that floor as a proxy for long-term durability.

See also: [[summaries/backtest-implementation-risk-660890a5]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0009__llm-enhanced-black-litterman-portfolio-optimization]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0010__alphaeval-a-comprehensive-and-efficient-evaluation-framework-for-formula-alpha-m]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0013__prudex-compass-towards-systematic-evaluation-of-reinforcement-learning-in-financ]]