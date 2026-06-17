---
source_original_title: "Budgeted Robust Intervention Design for Financial Networks with Common Asset Exposures"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "common-asset-interventions-36994b33"
source_nickname: "Common Asset Interventions"
doc_type: short
full_text: sources/common-asset-interventions-36994b33.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# Common Asset Interventions

## Summary
This paper studies how a regulator should allocate a limited pre-shock capital or liquidity buffer across banks in a financial network with both interbank liabilities and common external asset exposures. The goal is to reduce default contagion and systemic loss after asset-price shocks, using a budgeted intervention vector chosen before uncertainty is realized.

The work frames intervention design as an exact optimization problem under two uncertainty models: [[concepts/robust-optimization]] with \(\ell_\infty\) shocks and \(\ell_1\) shocks. It derives four synthesis results that turn the design tasks into linear programs, making the solutions computationally tractable and exact rather than heuristic.

## Main contributions
- **Default resilience maximization:** The intervention that maximizes the certified no-default region is obtained via a linear program.
- **Closed-form budget certificate:** For any target default-resilience margin, the paper provides a minimal-budget certificate.
- **Insolvency resilience maximization:** The intervention that maximizes the insolvency-resilience margin is also computed by a single linear program.
- **Worst-case loss minimization:** For a fixed stress radius, minimizing systemic clearing losses reduces to:
  - one linear program under \(\ell_\infty\) uncertainty,
  - a linear program with one scenario block per asset under \(\ell_1\) uncertainty.

## Key insight
Under \(\ell_1\) uncertainty, exact robustness scales linearly with the number of assets because robustness adds only one LP block per asset. This is the paper's main algorithmic efficiency result and makes the approach suitable for larger financial networks.

## Findings from experiments
The paper evaluates the method on:
- an 8-bank benchmark from [[concepts/financial-contagion-models]],
- a synthetic core-periphery network,
- a data-backed 107-bank calibration from the 2025 EBA transparency exercise.

Across these settings, optimized interventions significantly outperform uniform and exposure-proportional allocations.

Two qualitative patterns emerge:
- Under diffuse \(\ell_\infty\) shocks, resilience-maximizing and loss-minimizing allocations are very similar.
- Under concentrated \(\ell_1\) shocks, the two objectives diverge more noticeably.

## Why it matters
The paper provides a clean example of [[concepts/optimization-for-systemic-risk]]: a high-dimensional regulatory design problem reduced to exact, scalable convex programs. It is relevant to work on [[concepts/robust-control]], [[concepts/linear-programming]], and [[concepts/financial-stability]].

## Source details
- **Author:** Giuseppe C. Calafiore
- **Published:** 2026-03-28
- **arXiv:** 2603.27274v1

## Related Concepts
- [[concepts/systemic-risk-optimization]]
- [[concepts/program-synthesis]]
- [[concepts/knowledge-integration]]
- [[concepts/adversarial-reinforcement-learning]]
- [[concepts/differentiable-programming]]
- [[concepts/control-barrier-functions]]
- [[concepts/physics-informed-learning]]
- [[concepts/interpretable-control-skills]]
