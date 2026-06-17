---
sources: [summaries/stochastic-safety-control-synthesis-32ef70de.md]
brief: Barrier certificates extended to systems with delayed state dependence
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

# Krasovskii Control Barrier Certificates

Krasovskii control barrier certificates are an extension of [[concepts/control-barrier-certificates]] designed for systems whose safety conditions depend not only on the current state, but also on delayed or history-dependent states. They provide a way to certify and synthesize safety controllers for dynamics with time delays, especially when uncertainty or stochasticity is present.

## Core idea

Standard control barrier certificates express safety using a function of the current system state. For delayed systems, that is often insufficient because the future evolution depends on past states as well. A Krasovskii barrier certificate addresses this by adding an extra term that accounts for the influence of delayed components, creating a unified barrier structure over both present and delayed state information.

This makes it possible to formulate safety conditions that are better aligned with delayed dynamics, rather than treating delay as a nuisance or ignoring it in the certificate design.

## Why it matters

Time delays are common in control systems, but they complicate safety synthesis because the controller must respect constraints influenced by state history. Krasovskii control barrier certificates help bridge that gap by enabling:

- safety analysis for delayed systems,
- controller synthesis under input constraints,
- probabilistic safety guarantees in stochastic settings,
- algebraic reformulation of safety conditions for optimization.

## How the concept is used in the source document

In [[summaries/stochastic-safety-control-synthesis-32ef70de]], the authors apply Krasovskii control barrier certificates to discrete-time stochastic nonlinear polynomial systems with time-invariant delays. Their formulation augments the barrier with a summation term that captures delayed-state influence.

They then convert the resulting safety constraints into a [[concepts/sum-of-squares-optimization]] problem, which allows systematic synthesis of both the certificate and the associated safety controller.

## Key properties

A Krasovskii control barrier certificate typically aims to provide:

- **Delay awareness** — explicit handling of delayed states or history terms.
- **Safety invariance** — trajectories remain inside a safe set.
- **Controller synthesis** — not just verification, but construction of a controller.
- **Compatibility with polynomial systems** — especially when paired with SOS methods.
- **Probabilistic guarantees** — useful in stochastic dynamics.

## Related concepts

- [[concepts/control-barrier-certificates]]
- [[concepts/sum-of-squares-optimization]]
- [[concepts/stochastic-control]]
- [[concepts/delayed-systems]]
- [[concepts/formal-safety-guarantees]]

## In practice

This concept is most useful in safety-critical control for systems where:

- feedback is delayed,
- dynamics are polynomial or can be approximated polynomially,
- uncertainty must be handled rigorously,
- a certified controller is preferred over heuristic tuning.

Krasovskii control barrier certificates are therefore a formal tool for extending barrier-based safety synthesis into the delayed, stochastic setting.