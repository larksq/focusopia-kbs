---
sources: [summaries/money-back-tontines-285c0b87.md]
brief: Strategies that cap downside relative to a target floor while preserving upside.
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

# Portfolio Insurance

Portfolio insurance is a family of investment strategies designed to keep a portfolio above a target floor while still preserving some participation in upside. In systematic investing, it is used to balance downside control, capital preservation, and return seeking across changing market and life-cycle conditions.

## Core idea

The central goal is to define a minimum acceptable portfolio value or benefit level and then manage exposure so the portfolio or contract stays above that threshold over the investment horizon. Traditional approaches often rely on a risk-free asset, cash buffer, or dynamic hedging program, but these can create practical weaknesses in stressed markets and may reduce upside participation after drawdowns.

## Main variants

Common portfolio insurance frameworks include:

- **OBPI** — Option-Based Portfolio Insurance, which uses option structures to secure a floor.
- **CPPI** — Constant Proportion Portfolio Insurance, which dynamically allocates between risky and safe assets based on a cushion.

The source document [[summaries/systematic-investing-trading-and-market-analysis__0061__theory-of-performance-participation-strategies]] compares these standard approaches with performance-participation extensions.

## Key issue: cash lock-in

A known limitation of standard CPPI-like methods is **cash lock-in**: after a severe drawdown, the strategy may shift heavily into cash or low-risk assets and struggle to re-enter the market. This can reduce upside participation precisely when markets recover.

## Performance-participation connection

The source paper proposes a related idea: instead of guaranteeing against cash, the guarantee can be tied to the performance of another risky underlying. This produces **performance participation** strategies that aim to reduce cash lock-in while still offering downside protection.

Related concepts from the source include:

- [[concepts/option-based-performance-participation]]
- [[concepts/constant-proportion-performance-participation]]
- [[concepts/dynamic-hedging]]
- [[concepts/risk-management]]

## Extension to retirement income and tontines

Portfolio-insurance logic also appears in retirement decumulation, where the protected floor is not just a portfolio value but a promised income or wealth outcome. In [[concepts/retirement-decumulation]] settings, a retiree may combine withdrawals, asset allocation, and longevity pooling to manage downside risk while retaining growth exposure.

The source document [[summaries/money-back-tontines-285c0b87]] shows how a **money-back guarantee (MBG)** can be layered onto an individual tontine account. In that setting, the guarantee addresses bequest concerns by returning the initial premium through lifetime payments or a death benefit, while the investment policy still seeks a favorable tradeoff between expected withdrawals and tail risk.

This extends the portfolio-insurance idea from a pure market floor to a retirement-income floor, where protection is shaped by:

- **withdrawal decisions**
- **asset allocation**
- **longevity credits from pooling**
- **tail-risk control via CVaR**
- **ex post guarantee pricing with prudential buffers**

## Tradeoffs

Portfolio insurance strategies involve a core tradeoff:

- **Benefit:** downside protection and clearer loss control.
- **Cost:** reduced flexibility, path dependence, and in some designs exposure to systematic risk.

The retirement-decumulation example adds another layer: protection can improve bequest security and income stability, but it may require additional guarantee loading, especially when tail outcomes are unfavorable.

In the MBG tontine setting, the guaranteed outcome is no longer purely deterministic; it depends on mortality dynamics, investment returns, and the pricing rule used to fund the guarantee. That makes the insurance feature more like a stochastic floor than a fixed cash commitment.

## Why it matters

Portfolio insurance is important in systematic investing because it formalizes capital-protection rules inside an automated allocation framework. It is especially relevant in crisis regimes, where drawdown control, rebalancing logic, and hedging behavior become central.

It also matters in retirement finance, where the same ideas can be adapted to protect income, bequests, or terminal wealth under [[concepts/longevity-risk]] and [[concepts/systematic-longevity-risk]]. The tontine example illustrates how portfolio insurance can evolve from a market-risk management tool into a broader decumulation design pattern.

## Related source

- [[summaries/systematic-investing-trading-and-market-analysis__0061__theory-of-performance-participation-strategies]]
- [[summaries/money-back-tontines-285c0b87]]