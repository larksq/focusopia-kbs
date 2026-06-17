---
sources: [summaries/kernel-safety-barriers-c3314f27.md, summaries/neurosymbolic-smt-reasoning-fc67724a.md, summaries/stl-reachability-synthesis-bbff42cf.md]
brief: Verification by analyzing reachable states and certificates for mission feasibility and safety.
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

# Reachability-Based Verification

## Definition
Reachability-based verification is a formal method for checking whether a system can satisfy a desired specification by analyzing the set of states it can reach over time. Rather than reasoning about a single execution trace, it asks whether the system can reach, avoid, or remain within relevant regions of the state space under the system dynamics.

This concept is central to formal methods in control and planning, especially when specifications are expressed in temporal logic or when safety and feasibility must be established before execution.

## Core Idea
The central question is:

> From which states can the system still satisfy the mission?

To answer it, reachability-based verification computes reachable sets, or in backward form, the set of states from which the target condition can eventually be satisfied. If a specification is satisfied from a state, then the mission is feasible from that state; if not, no downstream controller can recover it.

## Key Mechanisms

### Backward Reachable Tube
A **backward reachable tube (BRT)** is the set of states from which a target condition can be reached while respecting constraints. In the source document [[summaries/stl-reachability-synthesis-bbff42cf]], the BRT is used to determine whether an STL mission is feasible.

### Temporal-Logic Feasibility
For **Signal Temporal Logic (STL)**, verification is not only about immediate safety but also about whether a time-bounded mission can be completed. Reachability-based verification checks whether the system can satisfy the temporal structure of the specification, including more general **multiple reach-avoid (MRA)** cases.

### Barrier-like Certificates for Reach-Avoid Verification
A closely related family of methods uses **barrier-like functions** to verify **reach-avoid** properties, especially in **stochastic discrete-time systems**. The comparative study in [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0272__comparative-analysis-of-barrier-like-function-methods-for-reach-avoid-verificati]] shows that these methods can provide formal certificates for infinite-horizon reach-avoid verification while trading off theoretical strength, conservativeness, and computational cost.

In this setting, reachability analysis is not only about computing sets directly, but also about synthesizing certificates that prove whether a target can be reached without violating avoidance constraints. This connects reachability-based verification to [[concepts/barrier-functions]] and broader [[concepts/formal-verification]] workflows.

### Approximate or Learned Reachability
Exact reachability is often computationally expensive. A common extension is to use learned approximations, such as deep neural networks, to estimate reachable sets faster while preserving useful verification power.

### Optimization-Based Synthesis
Reachability-style verification and certificate synthesis are often implemented using optimization methods. The comparative barrier-function study highlights two especially important approaches:

- **Semidefinite programming (SDP)** for constructing barrier-like certificates through convex optimization.
- **Counterexample-guided inductive synthesis (CEGIS)** for iteratively searching for certificates using counterexamples.

These methods illustrate how reachability-based verification can be made practical even when exact set computation is hard.

## Why It Matters
Reachability-based verification provides a rigorous bridge between:

- **high-level formal specifications** and
- **low-level executable control**

It is especially useful when safety constraints, dynamic obstacles, stochastic dynamics, or mission feasibility must be established before planning begins.

## In the Source Documents
The paper associated with [[summaries/stl-reachability-synthesis-bbff42cf]] uses reachability-based verification to:

- compute a BRT for STL missions,
- assess feasibility before control synthesis,
- support more general MRA specifications,
- and speed up analysis using a deep network approximation.

After verification, the system combines **MILP** for global planning and **MPC** for local execution, showing how reachability analysis can serve as the front end of a larger synthesis pipeline.

The paper associated with [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0272__comparative-analysis-of-barrier-like-function-methods-for-reach-avoid-verificati]] extends the picture from direct reachable-set analysis to certificate-based reach-avoid verification. It compares several barrier-like conditions for infinite-horizon stochastic reach-avoid problems and emphasizes how different formulations vary in tractability, conservativeness, and practical suitability.

## Related Concepts
- [[concepts/temporal-logic]]
- [[concepts/formal-verification]]
- [[concepts/control-synthesis]]
- [[concepts/safe-planning]]
- [[concepts/reachable-set-analysis]]
- [[concepts/program-synthesis]]
- [[concepts/barrier-functions]]
- [[concepts/reach-avoid-verification]]
- [[concepts/stochastic-systems]]
- [[concepts/semidefinite-programming]]
- [[concepts/cegis]]

## Summary
Reachability-based verification determines whether a system can satisfy a specification by analyzing the states it can reach, often through backward reachable sets or tubes. It is a foundational technique for proving feasibility, enabling safe planning, and connecting formal specifications to executable controllers. In more advanced settings, barrier-like certificates, SDP, and CEGIS extend reachability-style reasoning to stochastic reach-avoid verification.

See also: [[summaries/neurosymbolic-smt-reasoning-fc67724a]]

See also: [[summaries/kernel-safety-barriers-c3314f27]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0657__on-the-synthesis-of-reactive-collision-free-whole-body-robot-motions-a-complemen]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0756__dynamic-programming-for-symbolic-boolean-realizability-and-synthesis]]