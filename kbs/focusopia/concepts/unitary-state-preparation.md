---
sources: [summaries/analog-multi-antenna-transmitter-120939ae.md]
brief: Preparing a unit vector by programming a unitary transform.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/program-slicing-1983
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Unitary State Preparation

## Definition
Unitary state preparation is the task of choosing a unitary transform so that, when applied to a simple reference input state, it produces a desired target state exactly or approximately.

In mathematical form, given a target unit vector \(\bm c\), the goal is to program a unitary \(\bm V(\bm\varphi)\) such that

\[
\bm V(\bm\varphi)\bm e_1 = \bm c.
\]

Because unitary maps preserve norm, this is naturally suited to settings where the target vector has fixed total power or probability mass.

## Why it matters
This concept appears in both quantum and signal-processing settings whenever a system must realize an arbitrary normalized vector from a canonical input without changing total energy.

Typical advantages:

- exact norm preservation
- deterministic synthesis of a target state
- structured control over amplitudes and phases
- avoidance of iterative optimization when a closed-form program exists

## In the source document
In [[summaries/analog-multi-antenna-transmitter-120939ae]], the transmitter design is explicitly posed as a unitary state-preparation problem.

The paper treats the desired antenna excitation vector as

\[
\bm c = \bm x / \sqrt{P}, \qquad \|\bm c\|_2 = 1,
\]

and then programs a passive RF network so that a single coherent input tone is transformed into that target excitation.

Key details from the paper:

- The programmable network is **passive** and **interferometric**.
- In the ideal lossless case, its transfer is **unitary**.
- The target vector is synthesized through a **closed-form programming rule**.
- A **binary magnitude-splitting tree** allocates magnitudes.
- A **phase bank** assigns per-antenna phases.
- The overall control uses **\(2N-1\)** real tunable degrees of freedom.
- The procedure is **deterministic** and runs in **\(O(N)\)** time.

## Key intuition
A unitary transform can redistribute energy across output channels without loss. If the first input basis vector \(\bm e_1\) is treated as the source state, then the entire problem becomes one of engineering the transform so that this source lands on the desired normalized vector.

In the transmitter setting, this means:

- amplitudes are set by power splitting,
- phases are set by dedicated phase shifters,
- and the total RF power remains fixed.

This is a strong example of [[concepts/closed-form-programming]] applied to a physical control system.

## Broader pattern
Unitary state preparation is a useful abstraction for systems that need to map a simple seed state into a structured target while preserving total mass or energy. It often appears alongside:

- [[concepts/passive-programmable-networks]]
- [[concepts/analog-vs-digital-precoding]]
- [[concepts/rf-power-efficiency]]

In more general reasoning terms, it is an example of turning a synthesis problem into a constrained geometric construction: find the right transform, not the right output directly.

## Related pages
- [[summaries/analog-multi-antenna-transmitter-120939ae]]
- [[concepts/passive-programmable-networks]]
- [[concepts/closed-form-programming]]
- [[concepts/analog-vs-digital-precoding]]
- [[concepts/rf-power-efficiency]]

## One-sentence takeaway
Unitary state preparation is the problem of programming a norm-preserving transform to produce a chosen normalized target state from a simple reference input.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0292__reconfigurable-on-chip-vortex-beam-generation-via-acoustically-stimulated-brillo]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0479__fast-real-time-arbitrary-waveform-generation-using-graphic-processing-units]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0853__quantum-algorithm-exploration-using-application-oriented-performance-benchmarks]]