---
doc_type: short
full_text: sources/0011 - High Probability Bounds for Non-Convex Stochastic Optimization with Momentum.md
---

# High Probability Bounds for Non-Convex Stochastic Optimization with Momentum

## Source

- **Paper title:** High Probability Bounds for Non-Convex Stochastic Optimization with Momentum
- **Venue:** ICLR 2026 Poster
- **Authors:** Shaojie Li, Pengwei Tang, Bowei Zhu, Yong Liu
- **OpenReview:** https://openreview.net/forum?id=KirKWFPYJA
- **PDF:** https://openreview.net/pdf/8c299573fd3bddb67bb1e92ac207d313789e70b4.pdf

## Summary

This paper studies **stochastic gradient descent with momentum (SGDM)** in the setting of [[concepts/non-convex-optimization|non-convex optimization]], focusing on **high-probability** rather than expectation-based guarantees. It provides a systematic analysis of both **convergence** and **generalization** for SGDM, addressing a gap in the theory for momentum-based methods.

## Key contributions

### 1) High-probability convergence bounds for general non-convex objectives
The paper derives high-probability bounds on the **gradient norm** for SGDM in the general non-convex case. These results improve on existing theory by giving tighter convergence guarantees under probabilistic control.

### 2) First high-probability generalization bounds for SGDM
The authors also establish **generalization bounds** for SGDM, which are presented as the first of their kind for this optimizer in the non-convex regime. This makes the work relevant to understanding not just optimization behavior but also learning performance.

### 3) Faster rates under the PL condition
When the objective additionally satisfies the [[concepts/polyak-lojasiewicz-condition|Polyak-Łojasiewicz (PL) condition]], the analysis shifts from gradient-norm bounds to **function-value error** bounds. In this regime, the learning rates are faster than in the general non-convex setting.

### 4) Sharper rates under a Bernstein condition
With an extra mild [[concepts/bernstein-condition|Bernstein condition]] on the gradient, the paper obtains even sharper generalization results. In low-noise settings, the learning rate can reach approximately **\(\widetilde{\mathcal{O}}(1/n^2)\)**, where \(n\) is the sample size.

## Main ideas

- SGDM is widely used in practice, but its high-probability theory has lagged behind simpler methods.
- The analysis separates three regimes:
  - general [[concepts/non-convex-optimization|non-convex]] objectives,
  - objectives satisfying the [[concepts/polyak-lojasiewicz-condition|PL condition]],
  - and a further low-noise regime with a [[concepts/bernstein-condition|Bernstein condition]].
- Momentum is handled in a way that yields both optimization and learning-theoretic guarantees.
- The results connect [[concepts/high-probability-bounds|high-probability bounds]] with modern stochastic optimization practice.

## Why it matters

This paper strengthens the theoretical foundation of SGDM by showing that momentum-based training can be analyzed with meaningful high-probability guarantees in non-convex learning. The work is especially relevant for readers interested in [[concepts/generalization-bounds|generalization bounds]], stochastic optimization, and sharper rates under favorable noise conditions.

## Related concepts

- [[concepts/stochastic-gradient-descent-with-momentum]]
- [[concepts/non-convex-optimization]]
- [[concepts/high-probability-bounds]]
- [[concepts/generalization-bounds]]
- [[concepts/polyak-lojasiewicz-condition]]
- [[concepts/bernstein-condition]]

## Related Concepts
- [[concepts/stochastic-optimization]]
- [[concepts/loss-design]]
- [[concepts/task-weighting]]
- [[concepts/adaptive-compute]]
