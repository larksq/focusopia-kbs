---
source_original_title: "Money-Back Tontines for Retirement Decumulation: Neural-Network Optimization under Systematic Longevity Risk"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "money-back-tontines-285c0b87"
source_nickname: "Money-Back Tontines"
doc_type: short
full_text: sources/money-back-tontines-285c0b87.md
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

# Money-Back Tontines

This paper studies retirement decumulation in an individual tontine account with a [[concepts/money-back-guarantees]] overlay, focusing on how to balance income generation, bequest protection, and downside risk under [[concepts/systematic-longevity-risk]].

## Core problem
The retiree dynamically chooses:
- withdrawal rates
- asset allocation

The objective is to trade off:
- expected total withdrawals (EW)
- Conditional Value-at-Risk (CVaR) of terminal wealth

This is framed as a constrained stochastic control problem with realistic investment limits and a plan-to-live convention.

## Method
The authors develop a neural-network-based optimization approach for a high-dimensional retirement decision problem. The model incorporates:
- stochastic mortality
- mortality credits at the pool level
- international diversification
- an ex post pricing rule for the money-back guarantee

The guarantee premium is estimated using a simulation-based actuarial rule that combines expected guarantee cost with a prudential tail buffer.

## Main findings
- **International diversification** and **longevity pooling** produce the largest gains in the EW–CVaR trade-off.
- **Stochastic mortality** shifts the efficient frontier only modestly, in the expected direction.
- **Foreign equity** is used mainly as a state-dependent catch-up tool rather than a permanently dominant allocation.
- Implied MBG loads are driven more by **tail outcomes** and the chosen prudential buffer than by average payouts.

## Why it matters
The paper connects [[concepts/retirement-income-products]], [[concepts/tontines]], and [[concepts/risk-aware-portfolio-optimization]] with modern machine-learning-based control methods. It is especially relevant for evaluating how guaranteed floor features and pooled longevity mechanisms affect the design of decumulation products.

## Keywords
[[concepts/retirement-decumulation]], [[concepts/neural-network-optimization]], [[concepts/cvar]], [[concepts/longevity-risk]], [[concepts/international-diversification]], [[concepts/actuarial-pricing]]

## Related Concepts
- [[concepts/tontine-accounts]]
- [[concepts/portfolio-insurance]]
- [[concepts/risk-modeling]]
- [[concepts/sequential-decision-making]]
- [[concepts/intertemporal-portfolio-optimization]]
- [[concepts/dynamic-de-risking]]
- [[concepts/risk-sharing]]
- [[concepts/pareto-frontier-portfolio-optimization]]
- [[concepts/utility-indifference-valuation]]
- [[concepts/stochastic-gradient-methods]]
- [[concepts/strategy-combination-diversification]]
