---
source_original_title: "Implementation Risk in Portfolio Backtesting: A Previously Unquantified Source of Error"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "backtest-implementation-risk-660890a5"
source_nickname: "Backtest Implementation Risk"
doc_type: short
full_text: sources/backtest-implementation-risk-660890a5.md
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

# Backtest Implementation Risk

This paper defines **implementation risk** in portfolio backtesting: the divergence in results that comes not from the strategy logic itself, but from differences in how backtest engines implement the same strategy. It argues that backtest comparisons can hide engine-specific effects, especially when transaction costs are included, and proposes a metrology-inspired framework to measure those effects.

## Main contribution

The authors introduce four metrics for assessing implementation risk:

- **Engine sensitivity** — how much results change across backtest engines
- **Implementation uncertainty interval** — the range of plausible outcomes caused by engine differences
- **Divergence amplification factor** — how strongly small implementation differences grow under certain conditions
- **Conclusion stability index** — whether engine differences change the sign or decision implied by the results

## Study design

The evaluation runs:

- **15 benchmark strategies**
- across **5 independent open-source engines**
- on **30 non-overlapping stratified asset buckets**
- covering **180 S&P 500 stocks**
- under **4 transaction-cost regimes**

This setup isolates whether performance differences arise from the strategy or from engine behavior.

## Key findings

### Zero transaction cost
At zero cost, all five engines agree exactly, with **maximum divergence of 0.000%**. This indicates that when transaction costs are removed, the engines produce identical backtest outcomes for the tested strategies.

### Nonzero transaction cost
Once transaction costs are introduced, divergence becomes **structured and predictable** rather than random. The reported relationship between divergence and cost intensity is very strong (**Spearman rho = 0.93**).

Most strategies remain within **0.75 percentage points** of divergence, but **high-turnover rotation strategies** can reach **3.71%** divergence.

### Source-code forensics
The authors found **seven previously undocumented defects** across **three engines** and grouped them into a **five-category failure-mode taxonomy**. This suggests that implementation risk is not hypothetical; it is driven by concrete differences and bugs in engine logic.

### Decision impact
Despite measurable divergence, all engines agree on the **sign of every performance metric**, giving a **conclusion stability index of 1**. In other words, for the strategies studied, implementation risk did **not** flip investment decisions, but it did create meaningful ambiguity in performance attribution.

## Why it matters

The paper reframes backtesting as a problem of [[concepts/backtest-robustness]] and [[concepts/implementation-risk]]: even when strategy rules are fixed, the choice of engine can materially affect reported results. This is especially relevant for:

- strategy research workflows
- engine benchmarking
- transaction-cost modeling
- reproducible quant finance experiments
- interpreting performance differences in [[concepts/systematic-investing]]

## Takeaway

The core message is that portfolio backtests should be treated as **engine-dependent measurements**, not exact truth. Transaction-cost handling is a major source of divergence, and implementation risk should be quantified explicitly when comparing strategies or publishing backtest results.

## Availability

The paper reports that the **code and benchmark data are publicly available**.

## Related Concepts
- [[concepts/transaction-cost-aware-trading]]
- [[concepts/strategy-durability]]
- [[concepts/strategy-decay]]
- [[concepts/minimum-regime-performance]]
- [[concepts/time-series-momentum]]
- [[concepts/end-to-end-portfolio-construction]]
