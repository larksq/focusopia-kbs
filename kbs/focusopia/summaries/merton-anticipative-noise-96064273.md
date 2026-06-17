---
source_original_title: "Consumption-Investment with anticipative noise"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "merton-anticipative-noise-96064273"
source_nickname: "Merton Anticipative Noise"
doc_type: short
full_text: sources/merton-anticipative-noise-96064273.md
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

# Merton Anticipative Noise

This paper revisits the classical [[concepts/merton-consumption-investment-problem|Merton consumption--investment problem]] under a generalized noise interpretation using an $α$-integral, which interpolates between Itô, Stratonovich, and related conventions.

## Core idea

The authors study how changing the stochastic calculus convention affects optimal consumption and portfolio choice even when preferences and the opportunity set are otherwise fixed. The main effect is a systematic modification of the effective drift of risky-asset returns.

## Main findings

### Constant-volatility, log-utility case

For logarithmic utility and constant volatilities, the optimal policy has closed form in a market with $n$ risky assets:

- **Optimal consumption** remains a fixed fraction of wealth.
- **Optimal risky weights** are shifted by the $α$-interpretation:

$$
\theta_\alpha^* = V^{-1}(\mu - r\mathbf{1}) + \alpha\,V^{-1}\operatorname{diag}(V)\mathbf{1}
$$

where:
- $V$ is the return covariance matrix,
- $\mu$ is the vector of expected returns,
- $r$ is the risk-free rate,
- $\operatorname{diag}(V)$ is the diagonal matrix formed from the diagonal of $V$.

In the one-asset case, this simplifies to:

$$
\theta_\alpha^* = (\mu - r)/\sigma^2 + \alpha
$$

This makes the role of the noise convention especially transparent: it acts like an additive adjustment to the familiar mean-variance style risky allocation.

### State-dependent volatility case

The paper also shows that the effect becomes more interesting when volatility depends on a stochastic factor correlated with returns. In that setting, the $α$-interpretation introduces an additional drift correction proportional to the instantaneous covariation between factor noise and return noise.

A canonical example is a [[concepts/heston-stochastic-volatility|Heston stochastic volatility model]], where the optimal risky exposure depends inversely on the current variance level.

## Why it matters

The paper highlights that portfolio rules are not only sensitive to expected returns and covariance, but also to the chosen stochastic interpretation of the return dynamics. This is especially relevant for [[concepts/stochastic-control|stochastic control]] models, [[concepts/stochastic-volatility|stochastic volatility]], and theoretical work on how modeling conventions influence optimal investment behavior.

## Related concepts

- [[concepts/merton-consumption-investment-problem]]
- [[concepts/ito-stratonovich-conventions]]
- [[concepts/stochastic-volatility]]
- [[concepts/optimal-portfolio-choice]]
- [[concepts/stochastic-control]]

## Related Concepts
- [[concepts/anticipative-noise]]
- [[concepts/stochastic-calculus-conventions]]
- [[concepts/risk-modeling]]
- [[concepts/cross-asset-allocation]]
- [[concepts/out-of-sample-validation]]
- [[concepts/predictive-modeling-in-investing]]
- [[concepts/transaction-cost-aware-trading]]
- [[concepts/risk-parity]]
