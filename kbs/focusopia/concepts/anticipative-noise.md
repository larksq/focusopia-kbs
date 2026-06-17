---
sources: [summaries/merton-anticipative-noise-96064273.md]
brief: Noise interpretation that changes optimal investment drift and controls.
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

# Anticipative Noise

Anticipative noise refers to a stochastic modeling choice where the interpretation of randomness affects the effective dynamics of a system, rather than serving only as a neutral source of uncertainty. In continuous-time finance, this means that changing the stochastic integral convention can alter the drift term seen by an optimizer, and therefore change optimal consumption and portfolio rules.

## Why it matters

In classical [[concepts/merton-consumption-investment-problem|Merton-style consumption--investment problems]], asset returns are often modeled with Itô calculus. More general interpretations, such as Stratonovich-like or mixed conventions, can be represented with an $\alpha$-integral. This creates an interpolation between modeling choices and produces a systematic shift in the return drift.

That shift is not just technical: it changes the solution to the control problem.

## Key mechanism

Under anticipative noise, the same asset-return process can imply different effective investment opportunities depending on the chosen $\alpha$ interpretation. In the paper [[summaries/merton-anticipative-noise-96064273]], this shows up as:

- a drift correction to risky-asset returns,
- an additive adjustment to optimal portfolio weights,
- and, when volatility is state dependent, a correction tied to covariation between factor and return noise.

For constant volatilities and logarithmic utility, the portfolio rule is shifted by a term proportional to $\alpha$. In the single-asset case, the optimal risky exposure becomes the familiar mean-variance term plus an $\alpha$ offset.

## State-dependent effects

The concept becomes more consequential when volatility is stochastic and correlated with returns. Then anticipative noise can generate extra drift terms that depend on instantaneous factor-return covariation. This makes the optimal policy sensitive not just to levels of volatility, but also to how volatility and returns move together.

A canonical example is [[concepts/heston-stochastic-volatility|Heston stochastic volatility]], where the optimal risky exposure varies inversely with current variance.

## Related concepts

- [[concepts/merton-consumption-investment-problem]]
- [[concepts/ito-stratonovich-conventions]]
- [[concepts/stochastic-control]]
- [[concepts/optimal-portfolio-choice]]
- [[concepts/stochastic-volatility]]
- [[summaries/merton-anticipative-noise-96064273]]

## Summary

Anticipative noise is a modeling concept in which the interpretation of stochastic returns affects the economics of the problem. In portfolio optimization, it can shift optimal allocations, alter effective drift, and create additional corrections when volatility is state dependent.