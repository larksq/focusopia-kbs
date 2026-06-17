---
sources: [summaries/occupation-measure-invariants-3820b311.md]
brief: Exact computation of a program's output distribution from its prior
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Exact Probabilistic Inference

## Definition
Exact probabilistic inference is the task of computing a program’s output distribution precisely from its initial distribution, without resorting to sampling or approximation. It is especially challenging for probabilistic programs with [[loop-invariants|loops]] or unbounded recursion, where execution paths can be infinite and state visitation patterns are hard to summarize.

## Why it matters
In probabilistic programming, inference often aims to determine a posterior distribution after execution. Many practical systems approximate this with Monte Carlo methods or other statistical estimators. Exact probabilistic inference instead seeks a mathematically precise result, which is valuable when correctness, reproducibility, or formal analysis matters.

## Core challenges
Exact inference becomes difficult when programs include:

- **Loops** or recursion, which create unbounded execution behavior
- **State-dependent branching**, which complicates distribution propagation
- **Termination uncertainty**, where the probability of continuing or stopping depends on random choices
- **Initial-distribution sensitivity**, where results depend on the starting distribution rather than only on symbolic program structure

## Connection to the source document
The paper [[summaries/occupation-measure-invariants-3820b311]] addresses exact probabilistic inference for programs with loops by introducing **occupation invariants**.

Its key insight is to use the loop’s **occupation measure**, which records the expected number of visits to each program state under a given prior. From this semantic object, the authors derive invariants that support exact distributional reasoning. This makes the method a bridge between [[concepts/probabilistic-programming]], [[concepts/symbolic-reasoning]], and [[concepts/program-synthesis]].

## Key technical ideas
### Occupation measures
An occupation measure associates states with their expected visit counts during execution. This provides a quantitative summary of probabilistic loop behavior that is richer than simple reachability.

### Occupation invariants
Occupation invariants are loop invariants tailored to probabilistic programs. They are designed to encode the information needed for exact inference and are described as dual to [[concepts/probabilistic-martingales]], which are more commonly used for proving program properties.

### Generating-function synthesis
The paper proposes a template-based synthesis method that encodes occupation invariants as generating functions. This enables automated discovery of invariants rather than requiring them to be constructed manually.

## Important properties
Exact probabilistic inference via occupation invariants has several notable benefits:

- It can incorporate the **initial distribution** directly
- It supports **exact** rather than approximate distribution computation
- It can sometimes prove **positive almost sure termination** as a by-product
- It provides a symbolic framework suitable for automation

## Related concepts
- [[concepts/probabilistic-programming]]
- [[concepts/probabilistic-inference]]
- [[concepts/loop-invariants]]
- [[concepts/probabilistic-martingales]]
- [[concepts/generating-functions]]
- [[concepts/termination-analysis]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]

## Summary
Exact probabilistic inference is the symbolic, mathematically precise computation of output distributions for probabilistic programs. In the source paper, it is achieved for looping programs by synthesizing occupation invariants from generating functions, using occupation measures as the semantic foundation.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0390__cnot-oriented-synthesis-for-small-scale-boolean-functions-using-spatial-structur]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0456__sound-interval-based-synthesis-for-probabilistic-programs]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0753__gensql-a-probabilistic-programming-system-for-querying-generative-models-of-data]]