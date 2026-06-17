---
sources: [summaries/type-based-non-interference-fb5107b7.md]
brief: A global-specification style for distributed protocols and local behavior synthesis.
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

# Choreographic Programming

Choreographic programming is a style of writing **distributed protocols from a global viewpoint**. Instead of programming each participant independently, the developer describes the interaction as a single choreography, and local behaviors are then derived in a way that is intended to be correct by construction.

This makes choreographies a useful abstraction for reasoning about distributed systems, communication structure, and protocol correctness. The style is especially relevant when you want to preserve a system-level view while still generating implementable local programs.

## Core ideas

- **Global viewpoint**: the protocol is specified as one coordinated interaction rather than many separate endpoints.
- **Local behavior synthesis**: local roles can be projected or synthesized from the global description.
- **Correct-by-construction structure**: the choreography constrains the distributed implementation so that communication patterns remain well-formed.
- **Protocol reasoning**: because the whole interaction is explicit, it becomes easier to analyze coordination, control flow, and security properties.

## Why it matters

Choreographic programming is useful when distributed correctness is more important than ad hoc coordination. By keeping the global protocol explicit, it supports more reliable generation of local code and helps reduce mismatches between services or participants.

In the related paper [[summaries/type-based-non-interference-fb5107b7]], choreographies are combined with a **policy-parametric type system** that enforces [[concepts/non-interference]] and handles both explicit and implicit information flows. That connection shows that choreographic descriptions are not only about communication structure, but can also serve as a foundation for static security guarantees.

## Key properties highlighted by the source

- Choreographies describe distributed protocols from a **global viewpoint**.
- They enable **correct-by-construction synthesis of local behaviors**.
- The cited work adds a **type-based security discipline** on top of choreographic programs.
- The security system tracks **explicit flows**, **implicit flows**, and **recursive procedures**.

## Related concepts

- [[concepts/non-interference]]
- [[type systems]]
- [[concepts/implicit-flows]]
- [[security policies]]
- [[constraint generation]]
- [[recursive procedures]]
- [[distributed protocols]]
- [[concepts/symbolic-reasoning]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0552__research-vision-multi-agent-path-planning-for-cops-and-robbers-via-reactive-synt]]