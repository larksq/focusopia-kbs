---
sources: [summaries/stl-penalty-planning-ca91613b.md, summaries/temporal-spec-mining-d37c8602.md]
brief: Temporal logic for traces with data updates and first-order predicates.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# Temporal Stream Logic

## Overview
Temporal Stream Logic (TSL) is a logic for describing how values and state evolve over time in stream-based systems. It combines temporal reasoning with data-aware operations, making it useful when a specification must talk not only about **when** events happen, but also about **how** data changes as those events occur.

In the document [[summaries/temporal-spec-mining-d37c8602]], TSL appears in the finite-prefix form **TSL$_f$**, which extends [[concepts/ltlf|LTL$_f$]] with:
- **first-order predicates** over data
- **functional updates** that model state transformations
- finite-trace semantics suitable for mined execution traces

## Why it matters
Standard temporal logics are often good at expressing ordering, repetition, and eventuality, but they can be too limited for systems where the important behavior depends on **data transformations**. TSL addresses that gap by allowing specifications to refer to values and updates directly.

This makes it especially relevant for:
- [[concepts/specification-mining|specification mining]] from execution traces
- [[concepts/program-synthesis|program synthesis]] from observed behavior
- [[concepts/symbolic-reasoning|symbolic reasoning]] about stateful systems
- reactive systems where outputs depend on input history

## Key properties
- **Temporal**: expresses ordering constraints across time
- **Data-aware**: can reason about values, not just Boolean events
- **Update-capable**: models state changes through functional updates
- **Finite-trace friendly**: the TSL$_f$ variant is designed for finite execution prefixes

## In the source document
The paper uses TSL$_f$ as part of a unified approach to learning both:
1. the **data transformations** that explain traces, and
2. the **temporal specifications** that constrain them.

That combination allows the authors to mine richer models than Boolean-only approaches and then synthesize reactive programs from those learned specifications.

## Related concepts
- [[concepts/ltlf]]
- [[concepts/specification-mining]]
- [[concepts/sygus]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[summaries/temporal-spec-mining-d37c8602]]

See also: [[summaries/stl-penalty-planning-ca91613b]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0328__hyperqb-a-bounded-model-checker-for-hyperproperties]]