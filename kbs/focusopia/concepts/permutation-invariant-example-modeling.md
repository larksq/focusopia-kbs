---
sources: [summaries/trajectory-query-synthesis-6263de42.md, summaries/resyn-regex-synthesis-1d130a3a.md]
brief: Modeling example sets so order does not affect synthesis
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

# Permutation-Invariant Example Modeling

## Definition
Permutation-invariant example modeling is a way of representing a set of input-output examples so that the model’s behavior does **not depend on the order** in which the examples are presented. The core assumption is that the examples form an unordered set, and the synthesis or prediction process should treat any permutation of that set equivalently.

This idea is especially useful in [[concepts/program-synthesis]] tasks where the training signal comes from examples rather than full specifications.

## Why it matters
Many synthesis problems are naturally defined over **sets of examples**, not sequences. If a model is sensitive to example order, it may learn spurious patterns and become less stable or less generalizable. Permutation-invariant modeling helps address this by making the representation consistent under reordering.

In practice, this can improve:
- robustness to example presentation order
- generalization from few examples
- parameter efficiency in example-driven models
- compatibility with symbolic and neural synthesis pipelines

## In the ReSyn framework
The document [[summaries/resyn-regex-synthesis-1d130a3a]] introduces **Set2Regex**, a parameter-efficient synthesizer that captures the permutation invariance of examples.

In that context, permutation-invariant example modeling supports the synthesis of regular expressions by ensuring that the system learns from the **content of the example set**, not from arbitrary ordering. This is important for regex synthesis because examples often describe constraints collectively rather than as an ordered sequence.

## Key properties
- **Order-agnostic**: reordering examples should not change the model output.
- **Set-based representation**: examples are treated as a mathematical set or multiset.
- **Stable learning signal**: avoids dependence on presentation artifacts.
- **Useful in PBE**: especially relevant for [[concepts/program-synthesis-by-example]] and related example-driven synthesis systems.

## Related ideas
Permutation-invariant modeling is closely related to:
- [[concepts/symbolic-reasoning]]
- [[concepts/decomposition]]
- [[concepts/automated-program-synthesis]]
- set encoders and Deep Sets-style architectures

## Takeaway
Permutation-invariant example modeling makes example-driven synthesis more reliable by ensuring that the meaning of the example set stays the same regardless of ordering, which is a useful property for systems like Set2Regex.

See also: [[summaries/trajectory-query-synthesis-6263de42]]