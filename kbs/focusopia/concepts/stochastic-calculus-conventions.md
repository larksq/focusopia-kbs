---
sources: [summaries/merton-anticipative-noise-96064273.md]
brief: Different SDE interpretations that change drift and optimal decisions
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

# Stochastic Calculus Conventions

Stochastic calculus conventions specify how to interpret stochastic differential equations (SDEs) when the noise term is not ordinary differentiable calculus. Common choices include [[concepts/ito-stratonovich-conventions|Itô]] and Stratonovich, along with intermediate or generalized interpretations. These conventions can lead to different effective dynamics even when the underlying modeled system appears the same.

## Why they matter

In many applied models, especially finance and control, the chosen convention affects:

- the drift term implied by the SDE,
- the resulting solution paths,
- and the optimal control or investment policy derived from the model.

This means that “the same” stochastic model can produce different outcomes depending on how the noise is interpreted.

## Key idea

A generalized convention can be viewed as changing how stochastic integration is performed. In practical terms, this often creates an extra drift correction. That correction may be constant in simple models or state-dependent when volatility itself is random or correlated with other variables.

## Connection to the source document

The document [[summaries/merton-anticipative-noise-96064273]] studies the classical [[concepts/merton-consumption-investment-problem|Merton consumption--investment problem]] under an $α$-integral, which interpolates between Itô, Stratonovich, and related conventions.

Its main lesson is that changing the stochastic calculus convention alters optimal portfolio choice by shifting the effective drift of returns. In the constant-volatility case, this produces an explicit portfolio adjustment. In the state-dependent case, such as a [[concepts/heston-stochastic-volatility|Heston stochastic volatility]] model, the convention induces additional drift terms tied to the covariation between return noise and factor noise.

## Conceptual takeaway

Stochastic calculus conventions are not just mathematical formalities. In finance and control, they can materially change the inferred return process and therefore the resulting optimal strategy.

## Related concepts

- [[concepts/merton-consumption-investment-problem]]
- [[concepts/optimal-portfolio-choice]]
- [[concepts/stochastic-control]]
- [[concepts/stochastic-volatility]]
- [[concepts/heston-stochastic-volatility]]
- [[summaries/merton-anticipative-noise-96064273]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0039__smart-leverage-rethinking-the-role-of-leveraged-exchange-traded-funds-in-constru]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0059__trading-profit-attribution-for-the-size-factor]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0131__maximum-principle-for-discrete-time-robust-stochastic-optimal-control-problem]]