---
sources: [summaries/row-constrained-strand-arrays-020a9911.md]
brief: Algorithms that make decisions without full future information.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# Online Algorithms

Online algorithms are algorithms that must make decisions incrementally, using only the information available so far rather than the full future input. Their central challenge is that each choice is made under uncertainty, so performance is often measured against an optimal offline algorithm that knows the entire sequence in advance.

## Core idea

In an online setting, the algorithm receives events or requests one step at a time and must act immediately. It cannot revise past actions, so the quality of a strategy depends on how well it balances current needs against unknown future events.

Common themes in online algorithms include:

- **Limited information**: decisions are made without full look-ahead.
- **Competitive analysis**: comparing an online strategy to an offline optimum.
- **Greedy heuristics**: simple policies that perform well despite uncertainty.
- **Tradeoffs between foresight and adaptability**: even a small amount of look-ahead can improve results.

## Connection to the source document

The summary page [[summaries/row-constrained-strand-arrays-020a9911]] studies a row-constrained DNA synthesis scheduling problem through this lens. The paper shows that:

- a **laggard-first** strategy is an effective online policy,
- **no online policy without look-ahead** can asymptotically beat the proven bound,
- and adding **single-symbol look-ahead** can strictly improve performance in the binary case.

This is a concrete example of how online decision-making can be analyzed mathematically under uncertainty and resource constraints.

## Why this concept matters

Online algorithms are useful whenever actions must be taken sequentially in real time, including scheduling, caching, routing, and resource allocation. They are especially important when:

- future inputs are unknown,
- decisions are irreversible,
- and efficiency depends on reacting well to changing conditions.

## Related concepts

- [[concepts/dynamic-programming]]
- [[concepts/look-ahead]]
- [[concepts/markov-chains]]
- [[concepts/scheduling]]
- [[concepts/dna-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0267__dynamic-boolean-synthesis-with-zero-suppressed-decision-diagrams]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0355__provably-optimal-quantum-circuits-with-mixed-integer-programming]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0553__certified-inductive-synthesis-for-online-mixed-integer-optimization]]