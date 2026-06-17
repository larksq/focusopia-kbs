---
sources: [summaries/kernel-safety-barriers-c3314f27.md, summaries/stochasticbarrier-jl-toolbox-f7c11e1f.md]
brief: Probabilistic barrier certificates for safety and reach-avoid verification under uncertainty
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/penalty-methods-2248
---

# Stochastic Barrier Functions

Stochastic Barrier Functions (SBFs) are mathematical certificates used to verify the **safety** of stochastic dynamical systems. They generalize barrier-certificate ideas from deterministic control and formal methods to systems whose evolution includes randomness, such as **additive Gaussian noise**, discrete-time stochastic dynamics, uncertain transitions, and partially modelled environments.

## What they do

An SBF provides a way to prove that a system is unlikely to enter unsafe states, or to bound the probability of violating a safety property over time. In practice, this makes SBFs useful for **probabilistic safety verification** and for deriving explicit **safety probability bounds**.

More broadly, barrier-like certificates are also used for **reach-avoid verification**, where the goal is to prove that a system can reach a target set while avoiding unsafe states. Recent comparative work shows that different barrier-like formulations trade off theoretical strength, conservativeness, and computational tractability in this setting.

## Core idea

The barrier-function approach works by constructing a function over the system state space that separates safe from unsafe behavior and satisfies constraints that make unsafe transitions provably unlikely. For stochastic systems, these constraints must account for noise, uncertainty, and distribution shift, which makes synthesis more difficult than in the deterministic case.

A key theme in recent work is to learn or approximate these certificates from data rather than requiring a fully known model. This turns the problem into one of combining [[concepts/kernel-methods|kernel methods]], optimization, and formal reasoning to obtain certificates that remain valid under uncertainty.

## In the source documents

In [[summaries/stochasticbarrier-jl-toolbox-f7c11e1f]], the StochasticBarrier.jl toolbox synthesizes SBFs for:

- **Linear systems**
- **Polynomial systems**
- **Piecewise affine (PWA) systems**

The PWA formulation is especially important because it can approximate a broad class of dynamics, including many nonlinear systems.

### Synthesis methods

The toolbox supports two major approaches:

- **Sum-of-Squares (SOS) optimization**, solved with semi-definite programming
- **Piecewise constant (PWC)** methods, solved with two LP-based engines and one gradient-descent engine

This shows that SBFs can be synthesized through multiple optimization paradigms, each with different tradeoffs in scalability and precision.

In [[summaries/kernel-safety-barriers-c3314f27]], the barrier is learned directly from trajectories using **conditional mean embeddings** in an [[concepts/reproducing-kernel-hilbert-space|RKHS]]. The method constructs an **RKHS ambiguity set** that can be inflated to improve robustness against out-of-distribution behavior, and it uses a **finite Fourier expansion** to convert a difficult semi-infinite optimization problem into a tractable **linear program**. The resulting **spectral barrier** can be computed efficiently with the **fast Fourier transform (FFT)**.

This newer approach broadens the SBF idea in two important ways:

- It supports **data-driven safety synthesis** for black-box systems with discrete-time stochastic dynamics.
- It connects barrier synthesis to **distributionally robust optimization**, making the certificate more resilient when test-time system behavior differs from training data.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0272__comparative-analysis-of-barrier-like-function-methods-for-reach-avoid-verificati]], several representative barrier-like conditions for **infinite-horizon reach-avoid verification** in stochastic discrete-time systems are compared directly. The paper emphasizes that barrier-like methods differ not only in proof strength but also in **computational tractability** and **conservativeness**. It also illustrates practical synthesis using **semidefinite programming (SDP)** and **counterexample-guided inductive synthesis (CEGIS)**.

That comparison is useful for understanding SBFs as part of a broader family of certificates:

- Some formulations are more theoretically expressive but harder to solve.
- Others are more computationally practical but can be more conservative.
- The choice of synthesis workflow, such as SDP or CEGIS, strongly affects usability.

## Why it matters

SBFs are a bridge between **symbolic reasoning**, **optimization**, and **control verification**. They turn a hard safety question into a constructive search problem: find a function that certifies safety under uncertainty.

This makes them relevant to:

- [[concepts/safety-verification]]
- [[concepts/reach-avoid-verification]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/linear-programming]]
- [[concepts/gradient-descent]]
- [[concepts/piecewise-affine-systems]]
- [[concepts/distributionally-robust-optimization]]
- [[concepts/conditional-mean-embeddings]]
- [[concepts/temporal-logic]]
- [[concepts/counterexample-guided-inductive-synthesis]]
- [[concepts/semidefinite-programming]]

## Practical significance

SBF-based verification can scale well and produce strong safety bounds, especially when paired with approximation or learning-based synthesis methods. The toolbox-oriented approach shows that SBFs can be instantiated across multiple system classes, while the kernel-based approach shows that they can also be learned from data for black-box controllers and uncertain environments.

The comparative reach-avoid analysis adds an important caution: no single barrier-like formulation is best in every setting. In practice, the best choice depends on whether the user prioritizes:

- stronger guarantees,
- lower conservativeness,
- or better computational scalability.

Together, these results suggest that SBFs are becoming a practical interface between formal safety guarantees and modern data-driven control systems.

## Related concept relationships

- SBFs are a probabilistic analogue of barrier certificates in formal methods.
- They are often synthesized using convex optimization, piecewise approximations, kernel-based learning, or counterexample-guided search.
- They support automated verification for systems where exact reasoning is difficult because of noise.
- They can be extended toward more general temporal-logic specifications beyond pure safety.
- They overlap with the broader family of **barrier-like functions** used in reach-avoid verification.

## See also

- [[summaries/stochasticbarrier-jl-toolbox-f7c11e1f]]
- [[summaries/kernel-safety-barriers-c3314f27]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0272__comparative-analysis-of-barrier-like-function-methods-for-reach-avoid-verificati]]
- [[concepts/safety-verification]]
- [[concepts/reach-avoid-verification]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0338__distributionally-robust-control-with-end-to-end-statistically-guaranteed-metric-]]