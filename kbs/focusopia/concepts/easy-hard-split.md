---
sources: [summaries/hierarchical-planning-abstractions-0dbe7990.md, summaries/haskell-evariste-5e2a475f.md]
brief: A decomposition that separates easy surface structure from hard core work.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Easy-Hard Split

## Definition
The **easy-hard split** is a formal strategy for understanding, designing, or solving a problem by separating it into two parts:

- an **easy** part that is simple to state, explain, or manipulate
- a **hard** part that contains the real computational or conceptual difficulty

The goal is to make the hard part more manageable by isolating it behind a cleaner interface, representation, or abstraction.

## Why it matters
This idea is useful in both **program analysis** and **program synthesis** because it encourages a clear division between:

- what can be expressed directly and readably
- what requires deeper reasoning, search, or transformation

In practice, this often leads to better abstractions, clearer APIs, and more maintainable code.

## In the source document
The document [[summaries/haskell-evariste-5e2a475f]] presents the easy-hard split as a general and productive strategy for improving software design and documentation. It uses Haskell functions from Hackage as case studies and argues that:

- clear conceptual design often comes from separating easy and hard aspects of a task
- functional programming is especially well suited to this style of decomposition
- the same idea can support both **analysis** and **synthesis** of programs

The paper frames better documentation as a symptom of better conceptual structure, not just better prose.

## Core pattern
A typical easy-hard split looks like this:

1. Identify the part of the problem that is straightforward to represent.
2. Isolate the difficult reasoning or computation into a separate component.
3. Expose a simpler outer layer that hides the complexity.
4. Use the split to improve explanation, reuse, or automated reasoning.

## Related ideas
The easy-hard split connects to several nearby concepts:

- [[concepts/program-synthesis]] — the hard part may be the search or construction process
- [[concepts/symbolic-reasoning]] — symbolic structure can express the easy part cleanly
- [[concepts/compositional-reasoning]] — problems become easier when broken into structured parts
- [[concepts/abstraction]] — the split often produces a higher-level view of the task
- [[concepts/functional-programming]] — algebraic structure makes the decomposition natural

## Practical implications
The concept suggests a useful design heuristic:

- if a function, API, or reasoning task feels messy, look for a simpler representation of the interface
- keep the difficult logic centralized and hidden when possible
- prefer designs where the user interacts with the easy part, while the system manages the hard part internally

## Example interpretation
In Haskell, a function may expose a clean type and concise meaning while the implementation handles complicated transformations or invariants behind the scenes. This makes the function easier to document, analyze, and reuse.

## Summary
The easy-hard split is a decomposition strategy for turning difficult problems into cleaner, more tractable systems by separating surface simplicity from underlying complexity.

See also: [[summaries/hierarchical-planning-abstractions-0dbe7990]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0506__madil-an-mdl-based-framework-for-efficient-program-synthesis-in-the-arc-benchmar]]