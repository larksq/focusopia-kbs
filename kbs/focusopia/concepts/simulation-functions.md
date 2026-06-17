---
sources: [summaries/first-order-algorithm-synthesis-9d4b7c45.md, summaries/hierarchical-model-reduction-5add6350.md]
brief: Formal relations that certify a reduced model tracks the original system.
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

# Simulation Functions

## Definition
A **simulation function** is a formal relation between an original dynamical system and a simpler abstraction, such as a reduced-order model ([[concepts/model-order-reduction]]). It certifies that trajectories of the abstraction approximate trajectories of the full system within a quantitative error bound.

In control and verification, simulation functions are used to justify that a controller designed on a simpler model will still behave well when refined back to the real system.

## Core role
Simulation functions provide three main guarantees:

- **Abstraction validity**: the reduced model is not just simpler, but provably related to the original system.
- **Error bounding**: the mismatch between output trajectories can be bounded quantitatively.
- **Controller transfer**: control policies synthesized on the abstraction can be lifted to the original system through an [[concepts/interface-function|interface function]].

## How they are used in the source document
In [[summaries/hierarchical-model-reduction-5add6350]], simulation functions are central to a data-driven framework for hierarchical control.

The paper uses simulation functions to:

- relate an unknown discrete-time linear system to a reduced-order model,
- bound the difference between their output trajectories,
- and support controller refinement using data collected from a single noisy trajectory.

A key contribution is that the simulation function is not assumed to be known in advance; instead, it is **constructed from noisy input-state data** via a semidefinite program. This makes the certification process compatible with [[concepts/data-driven-control]] and [[concepts/semidefinite-programming]].

## Why it matters
Simulation functions are useful when the original system is too complex, partially unknown, or only observed through noisy measurements. They give a principled way to:

- work with reduced models without losing formal guarantees,
- reason about robustness under uncertainty,
- and build hierarchical control pipelines where synthesis happens on an abstraction first.

## Related ideas
- [[concepts/model-order-reduction]]
- [[concepts/data-driven-control]]
- [[concepts/hierarchical-control]]
- [[concepts/semidefinite-programming]]
- [[concepts/robust-control]]
- [[concepts/interface-function]]
- [[summaries/hierarchical-model-reduction-5add6350]]

## Practical takeaway
A simulation function is the mathematical bridge that makes reduced-model control trustworthy: it certifies approximation quality, supports refinement, and turns a smaller model into a safe proxy for the original system.

See also: [[summaries/first-order-algorithm-synthesis-9d4b7c45]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0133__optimization-based-robust-permissive-synthesis-for-interval-mdps]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0474__convex-data-driven-contraction-with-riemannian-metrics]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0496__synthesis-of-safety-certificates-for-discrete-time-uncertain-systems-via-convex-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0815__explicit-feedback-synthesis-for-nonlinear-robust-model-predictive-control-driven]]

<!-- merged-from-source-shard:program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-11:simulation-functions.md -->
## Additional source-shard contribution (program-synthesis-symbolic-reasoning-and-arc-style-problem-solving:shard-11)

# Simulation Functions

## Definition
Simulation functions are mathematical relations used to compare the behavior of two dynamical systems, typically a full-order system and a simplified or reduced model. They provide a formal way to bound the discrepancy between trajectories, making it possible to reason about whether one system can safely approximate another.

## Why They Matter
In model reduction and control, simulation functions help answer a central question: **how close is the reduced model to the original system?**

They are useful because they:
- provide a trajectory-level notion of similarity,
- support guarantees for controller transfer from a reduced model to the original system,
- work with systems that are too complex to analyze directly,
- enable formal reasoning even when models are learned from data.

## Role in the Source Document
In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0129__data-driven-model-order-reduction-of-nonlinear-systems-with-noisy-data]], simulation functions are the key formal tool used to connect a data-driven reduced-order model with the original unknown nonlinear system.

The paper uses them to:
- establish similarity relations between output trajectories,
- jointly construct the reduced model and the simulation function from noisy input-state data,
- derive interface functions that transfer controllers from the ROM back to the original system,
- support controller synthesis with high-level logic specifications.

## Key Properties
A simulation function typically expresses that:
- the reduced system tracks the relevant behavior of the original system,
- the mismatch between outputs is bounded,
- the bound can be preserved under suitable control inputs.

In the paper’s setting, these properties are encoded through data-dependent semidefinite programs, so the simulation function is not just assumed but constructed from observed data.

## Related Concepts
- [[concepts/model-order-reduction]] — the process of simplifying a high-dimensional dynamical system.
- [[concepts/data-driven-control]] — control design from measured data rather than an explicit model.
- [[concepts/formal_controller_synthesis]] — designing controllers with guarantees.
- [[concepts/noisy_system_identification]] — inferring system structure from corrupted measurements.

## Intuition
A simulation function acts like a certified bridge between two systems. If the bridge is strong enough, then control decisions made on the simpler system can be trusted on the original one, up to a quantified error.

## Takeaway
Simulation functions are a formal abstraction tool for proving that a reduced or learned system is a trustworthy surrogate for a complex dynamical system.

See also: [[summaries/stochasticbarrier-jl-toolbox-f7c11e1f]]

See also: [[summaries/stl-reachability-synthesis-bbff42cf]]

See also: [[summaries/kernel-safety-barriers-c3314f27]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0338__distributionally-robust-control-with-end-to-end-statistically-guaranteed-metric-]]
