---
source_original_title: "Generating Functions Meet Occupation Measures: Invariant Synthesis for Probabilistic Loops (Extended Version)"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "occupation-measure-invariants-3820b311"
source_nickname: "Occupation Measure Invariants"
doc_type: short
full_text: sources/occupation-measure-invariants-3820b311.md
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

# Occupation Measure Invariants

## Summary
This paper studies **exact inference** for probabilistic programs with loops or unbounded recursion, where the goal is to derive the program’s output distribution from an initial distribution. Instead of relying on statistical approximation, the authors propose a mathematically exact approach based on a new kind of loop invariant called an **occupation invariant**.

The core idea is to use the loop’s **occupation measure**, which records the expected number of visits to each program state under a given initial distribution. From this measure, the paper defines occupation invariants that are closely related to [[concepts/probabilistic-inference]] and [[concepts/loop-invariants]], but are especially suited to probabilistic control flow. These invariants are described as essentially dual to [[concepts/probabilistic-martingales]], the standard technique in formal probabilistic loop analysis.

## Key Contributions
- Introduces **occupation invariants** for reasoning about probabilistic loops.
- Connects invariant synthesis to the **occupation measure** of a program.
- Shows that occupation invariants can incorporate the **initial distribution** directly.
- Demonstrates that the method can also provide a proof of **positive almost sure termination** as a by-product.
- Presents an **automatic, template-based synthesis** method by encoding invariants as **generating functions**.
- Evaluates the approach on benchmarks, showing it is implementable in practice.

## Main Ideas
### Exact inference for probabilistic loops
Probabilistic programming often requires computing posterior distributions after program execution. Loops make this difficult because they introduce potentially unbounded behavior. The paper addresses this by aiming for exact symbolic reasoning rather than Monte Carlo-style approximation.

### Occupation measures as semantic structure
The occupation measure tracks expected state visitation counts. This provides a richer semantic object than ordinary loop summaries because it captures how often states are reached, not just whether they are reachable.

### Occupation invariants as a dual to martingales
Where martingales are commonly used to prove properties of probabilistic programs, occupation invariants offer a complementary perspective. They are particularly useful for exact distributional reasoning and can naturally express dependence on the starting distribution.

### Generating-function-based synthesis
The synthesis procedure is template-based: candidate invariants are encoded as generating functions and solved automatically. This gives the paper a symbolic reasoning flavor aligned with [[concepts/symbolic-reasoning]] and broader [[concepts/program-synthesis]] methods.

## Why It Matters
The paper contributes a mathematically grounded technique for analyzing probabilistic loops, with potential relevance to program verification, probabilistic inference, and symbolic automation. Its emphasis on exactness, invariant synthesis, and a constructive encoding strategy makes it a useful bridge between probabilistic semantics and automated reasoning.

## Related Concepts
- [[concepts/occupation-measures]]
- [[concepts/probabilistic-loop-invariants]]
- [[concepts/exact-probabilistic-inference]]
- [[concepts/quantitative-semantics]]
- [[concepts/neuro-symbolic-reasoning]]
- [[concepts/verification-condition-proving]]
- [[concepts/recursive-symbolic-synthesis]]
- [[concepts/example-based-synthesis]]
- [[concepts/constrained-tree-search-in-synthesis]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/probabilistic-programming]]
- [[concepts/probabilistic-inference]]
- [[concepts/loop-invariants]]
- [[concepts/probabilistic-martingales]]
- [[concepts/generating-functions]]
- [[concepts/termination-analysis]]