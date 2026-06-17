---
sources: [summaries/merton-anticipative-noise-96064273.md]
brief: Stochastic calculus conventions that alter SDE drift interpretation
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

# Itô and Stratonovich Conventions

Itô and Stratonovich conventions are two standard ways to interpret stochastic differential equations (SDEs) with noisy terms. They often lead to different drift terms, even when the underlying randomness is the same, so the modeling choice can change the resulting dynamics and any optimal control derived from them.

## Why the convention matters

In stochastic modeling, the same formal SDE can represent different processes depending on whether it is read in the Itô sense, the Stratonovich sense, or through a generalized interpolation between them. The distinction is not just technical: it changes how noise contributes to the effective drift.

This is important in [[concepts/stochastic-control]] and [[concepts/optimal-portfolio-choice]], where the interpretation of the return process can alter the optimal policy.

## Connection to the source document

In [[summaries/merton-anticipative-noise-96064273]], the authors revisit the classical [[concepts/merton-consumption-investment-problem]] using a generalized $α$-integral that interpolates between Itô, Stratonovich, and related conventions.

Their key point is that, holding preferences and the opportunity set fixed, the chosen noise interpretation changes the effective drift of risky-asset returns. For log utility and constant volatility, this produces a closed-form shift in optimal risky weights. In the single-asset case, the convention parameter appears directly as an additive adjustment to the usual allocation rule.

## Key ideas

- **Itô convention**: a common default in finance and stochastic control, especially when noise is treated as non-anticipative.
- **Stratonovich convention**: often used when SDEs arise as limits of smoother dynamical systems.
- **Generalized interpolations**: useful when one wants a family of conventions between these extremes.
- **Drift correction**: changing the convention can create an apparent extra drift term.
- **Portfolio impact**: in investment problems, this can shift the optimal risky exposure.

## In the source paper

The paper shows two regimes where the convention matters:

1. **Constant-volatility markets**
   - Optimal consumption remains a fixed fraction of wealth.
   - Optimal portfolio weights are shifted by the $α$-interpretation.

2. **State-dependent volatility**
   - When volatility is driven by a stochastic factor correlated with returns, the interpretation creates an extra drift correction.
   - In a [[concepts/heston-stochastic-volatility]]-type setting, this changes the optimal exposure as variance evolves.

## Related concepts

- [[concepts/merton-consumption-investment-problem]]
- [[concepts/stochastic-control]]
- [[concepts/optimal-portfolio-choice]]
- [[concepts/stochastic-volatility]]
- [[concepts/heston-stochastic-volatility]]
- [[summaries/merton-anticipative-noise-96064273]]

## Practical takeaway

When using SDEs in finance or control, the choice between Itô and Stratonovich is not merely notational. It can change drift, alter optimal controls, and affect the interpretation of empirical or theoretical results.