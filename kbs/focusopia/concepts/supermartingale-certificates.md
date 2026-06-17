---
sources: [summaries/stochastic-safety-control-synthesis-32ef70de.md]
brief: Proof certificates that bound or prove probabilistic system behavior
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Supermartingale Certificates

A **supermartingale certificate** is a proof artifact used in the quantitative verification and synthesis of probabilistic programs and stochastic dynamical systems. It typically provides a mathematically sound way to establish probabilistic guarantees about future behavior, such as safety, reachability, and termination, by encoding a potential-like function whose expected value decreases or is otherwise constrained along system trajectories.

## Core idea

Supermartingale certificates express a progress condition over system evolution. Intuitively, they capture a potential function that tends to decrease in expectation, or that is otherwise controlled strongly enough to support probabilistic reasoning about the future. This makes them useful for proving bounds on the probability of reaching unsafe or target states, and for certifying that a process eventually satisfies a desired temporal property.

In learning-based verification pipelines, a neural network may propose a candidate certificate, and formal methods then check whether it satisfies the required constraints globally. In that setting, the certificate is the bridge between expressive approximation and sound proof: the learned candidate is only accepted if it can be formally validated.

## What the certificate can support

Supermartingale certificates are used to analyze questions such as:

- reachability bounds
- safety analysis
- assertion-violation probabilities
- termination analysis
- probabilistic invariance claims
- acceptance of temporal logic objectives

The certificate is “supermartingale-like” because it encodes a monotonicity or expected-progress condition that enables probabilistic reasoning about future system states.

## Classical use in quantitative verification

A large body of work uses supermartingale certificates to prove quantitative properties of stochastic systems. In this style of verification, a certificate is often searched for in a symbolic template class, checked with SMT or optimization methods, and then used as a formal witness that the system satisfies the property of interest.

This fits naturally with [[concepts/probabilistic-program-verification]], [[concepts/stochastic-dynamical-systems]], and [[concepts/symbolic-reasoning]], where the main challenge is to produce a proof object strong enough to summarize a system’s stochastic behavior.

## Learning-based certificate synthesis

In the source paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0067__quantitative-verification-with-neural-networks]], the workflow is:

1. Train a neural network to propose a certificate.
2. Optimize it over sampled states to tighten the probability bound.
3. Check validity over the full state space using SMT solving.
4. Add any counterexample back into training.
5. Repeat until the certificate is verified.

This makes the certificate the bridge between learning and proof: it is learned from data, but must satisfy formal constraints everywhere.

## Supermartingales for ω-regular specifications

The newer paper [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0781__stochastic-omega-regular-verification-and-control-with-supermartingales]] expands the role of supermartingale certificates from finite-horizon or reachability-style properties to **ω-regular specifications**. It introduces **Streett supermartingales**, which use the Robbins & Siegmund convergence theorem to characterize almost-sure acceptance of Streett conditions on general stochastic processes.

This is important because it shows that supermartingale certificates are not limited to simple safety or reachability properties. They can also certify infinite-horizon temporal objectives, including properties expressible in [[concepts/temporal-logic]] and linear temporal logic. The result generalizes reachability, safety, reach-avoid, persistence, and recurrence specifications, and applies to discrete-time stochastic dynamical models and probabilistic programs with discrete or continuous state spaces.

The paper also presents a synthesis algorithm for control policies and Streett supermartingales that is sound and complete under polynomial templates and polynomial post-expectations. In a piecewise-linear setting, the problem can be reduced to [[concepts/SMT-solving]]. This places supermartingale certificates firmly within [[concepts/program-synthesis]] and symbolic control synthesis, not just verification.

## How it relates to barrier certificates

Supermartingale certificates are closely related to [[concepts/control-barrier-certificates]] and other certificate-based proof objects, but they are often framed around probabilistic progress and quantitative verification rather than only invariance. In practice, these certificate families overlap in their use of polynomial constraints, optimization, and formal soundness.

The newer paper [[summaries/stochastic-safety-control-synthesis-32ef70de]] broadens this picture by showing that certificate-based synthesis can also handle **stochastic systems with delays**. It uses [[concepts/krasovskii-control-barrier-certificates]] for discrete-time stochastic nonlinear polynomial systems with time-invariant delays, reformulating the synthesis problem as a sum-of-squares optimization program. While this is not a supermartingale certificate in the narrow sense, it is part of the same broader design pattern: construct a mathematically structured certificate that can be synthesized algorithmically and checked for probabilistic safety guarantees.

## Why the delayed-system result matters

The delayed-system work shows that certificate-based reasoning is not limited to memoryless stochastic dynamics. By augmenting the barrier structure with delayed-state terms, the framework can synthesize safety controllers under input constraints and provide quantified probabilistic guarantees even when past states affect the present.

This is conceptually important for supermartingale-style verification because it illustrates how certificate methods extend to more realistic systems with memory, where the proof object must account for both current and historical state information.

## Why the ω-regular extension matters

The ω-regular extension shows that supermartingale certificates can serve as proof objects for much richer temporal logic objectives than bounded-time reachability. That makes them especially relevant for verification and controller synthesis problems where correctness depends on an infinite execution trace, not just a single stopping event.

This positions supermartingale certificates as a general-purpose proof mechanism across probabilistic verification, control synthesis, and temporal reasoning.

## Why it matters

Supermartingale certificates matter because they let researchers verify systems that may be too complex for purely symbolic methods. In neural-symbolic verification workflows, they enable a learned object to be turned into a rigorously checkable witness. In control-oriented settings, closely related certificates support controller synthesis and probabilistic safety guarantees. The ω-regular extension further shows that the same certificate paradigm can support richer temporal specifications and not just classical reachability-style properties.

## Related concepts

- [[concepts/neural-symbolic-reasoning]]
- [[concepts/counterexample-guided-synthesis]]
- [[concepts/probabilistic-program-verification]]
- [[concepts/stochastic-dynamical-systems]]
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/control-barrier-certificates]]
- [[concepts/krasovskii-control-barrier-certificates]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/temporal-logic]]
- [[concepts/SMT-solving]]
- [[concepts/omega-regular-specifications]]

## In the broader knowledge graph

This concept sits at the intersection of **formal methods**, **learning-based synthesis**, and **probabilistic verification**. It is a useful example of how a learned or synthesized object can serve as a rigorously checkable proof witness, which is a recurring pattern in neural-symbolic systems and safety-critical control.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0097__v-ocbf-learning-safety-filters-from-offline-data-via-value-guided-offline-contro]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0594__stochastic-optimal-control-in-hilbert-spaces-c-1-1-regularity-of-the-value-funct]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0660__piecewise-stochastic-barrier-functions]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0781__stochastic-omega-regular-verification-and-control-with-supermartingales]]