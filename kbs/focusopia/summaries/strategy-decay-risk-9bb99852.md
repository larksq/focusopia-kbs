---
source_original_title: "Measuring Strategy-Decay Risk: Minimum Regime Performance and the Durability of Systematic Investing"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "strategy-decay-risk-9bb99852"
source_nickname: "Strategy Decay Risk"
doc_type: short
full_text: sources/strategy-decay-risk-9bb99852.md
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

# Strategy Decay Risk

This paper argues that traditional risk measures such as volatility and drawdown miss a critical weakness in systematic strategies: **strategy decay** as market conditions evolve. It proposes **minimum regime performance (MRP)** as a quantitative way to measure how resilient a strategy remains across different historical environments.

## Core idea

MRP is defined as the **lowest realized risk-adjusted return** observed across distinct market regimes. Rather than focusing only on average or long-run performance, the metric asks a more demanding question: *how bad does the strategy get when the regime turns against it?* That makes MRP a lower-bound diagnostic for robustness.

## Key concepts

- [[concepts/regime-analysis]]: Strategies can behave very differently across market regimes.
- [[concepts/strategy-decay]]: Investment edge can erode as relationships weaken or crowding increases.
- [[concepts/risk-adjusted-return]]: The framework evaluates performance on a risk-adjusted basis rather than raw returns.
- [[concepts/factor-investing]]: The method is applied to a broad universe of established factor strategies.
- [[concepts/portfolio-fragility]]: MRP captures a dimension of fragility not seen in standard market-risk metrics.

## Main findings

- Systematic strategies are vulnerable to **progressive erosion of effectiveness** as regimes shift.
- Traditional metrics do not fully capture this structural vulnerability.
- MRP provides a practical measure of **durability** by identifying the worst regime-specific performance.
- The authors find a **trade-off between efficiency and resilience**: strategies with higher long-term Sharpe ratios do not necessarily have higher MRP.

## Why it matters

The paper reframes strategy evaluation around persistence and stress tolerance. A strategy may look excellent on average while still being fragile in specific regimes. MRP helps investors recognize that risk in systematic investing is not only about losses or volatility, but also about the **decay of alpha over time**.

## Takeaway

MRP offers a useful lens for comparing systematic strategies by asking whether their edge survives changing market conditions, making it a complement to conventional measures of [[concepts/market-risk]] and liquidity risk.

## Related Concepts
- [[concepts/minimum-regime-performance]]
- [[concepts/strategy-durability]]
- [[concepts/time-series-momentum]]
- [[concepts/transaction-cost-aware-trading]]
- [[concepts/cross-asset-allocation]]
- [[concepts/end-to-end-portfolio-construction]]
