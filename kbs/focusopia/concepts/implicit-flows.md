---
sources: [summaries/type-based-non-interference-fb5107b7.md]
brief: Leaks of sensitive data through control flow rather than direct data transfer.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Implicit Flows

## Overview
Implicit flows are information leaks that occur through **control flow**, not through direct data movement. A program may reveal secret information because a high-security value influences which branch is taken, which procedure is called, or whether a loop terminates. Even if the secret is never copied into a low-security variable, the observable behavior of the program can still expose it.

Implicit flows are a central concern in **information-flow security** and [[concepts/non-interference]] because they can violate confidentiality in subtle ways that are not captured by checking assignments alone.

## Why they matter
A system that only tracks explicit data transfers can miss leaks such as:
- branching on secret data,
- executing different code paths depending on a sensitive value,
- varying termination behavior based on private inputs.

These cases are especially important in security-typed languages and distributed systems, where observable control decisions may be just as revealing as direct outputs.

## In the source document
In [[summaries/type-based-non-interference-fb5107b7]], the authors describe a policy-parametric type system for choreographic programming that prevents leaks from high-security data to low-security observers. A key part of that system is a **program-counter discipline**, which tracks the security context induced by control flow.

That discipline exists specifically to handle both:
- **explicit flows**: direct propagation of data, and
- **implicit flows**: leakage through branching and other control-dependent behavior.

The paper uses this mechanism to support a proof of **termination-insensitive non-interference**, showing that low-level observations cannot depend on high-level secrets through either data or control effects, as long as termination behavior is not considered a leak.

## Key ideas
- **Control-flow sensitivity**: the security level of the current branch matters.
- **Program counter tracking**: remembers whether the current execution context depends on secret data.
- **Policy-parametric security**: the protection policy can vary while still enforcing non-interference.
- **Security for choreography**: implicit flows matter even in global protocol specifications.

## Related concepts
- [[concepts/non-interference]]
- [[type systems]]
- [[concepts/choreographic-programming]]
- [[security policies]]
- [[explicit flows]]
- [[program counter discipline]]
- [[termination-insensitive non-interference]]