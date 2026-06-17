---
source_original_title: "Inductive First-Order Formula Synthesis by ASP: A Case Study in Invariant Inference"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "asp-formula-synthesis-9d7fb6bf"
source_nickname: "ASP Formula Synthesis"
doc_type: short
full_text: sources/asp-formula-synthesis-9d7fb6bf.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/program-slicing-1983
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# ASP Formula Synthesis

This paper presents a framework for synthesising first-order logic (FOL) formulas from examples, with a focus on improving [[concepts/symbolic-reasoning]] workflows for transition-system invariant inference.

## Main contribution

The authors study existing approaches to first-order invariant synthesis and classify their encoding techniques in answer set programming (ASP). From this analysis, they introduce **orthogonal slices**, a formula-enumeration method that partitions the search space into smaller, manageable chunks.

## Key ideas

- **First-order formula synthesis from examples**: the system searches for candidate FOL formulas that explain observed behavior.
- **Invariant inference for transition systems**: the target application is discovering useful invariants for distributed systems and similar verification problems.
- **ASP-based encoding**: the paper frames formula synthesis as an answer set programming problem.
- **Orthogonal slices**: a new enumeration strategy that splits the candidate space to support incremental pruning.
- **Framework composition**: the approach makes it easier to combine multiple invariant-inference methods within one pipeline.

## Findings

- The proposed slicing strategy enables **incremental candidate pruning**, reducing unnecessary search.
- When combined with existing FO invariant synthesis techniques, the framework named **FORCE** substantially accelerates a state-of-the-art distributed-system invariant inference algorithm.
- The method also supports **novel optimisations** by composing different inference frameworks.

## Why it matters

This work shows how careful search-space structure can make symbolic synthesis more scalable. It sits at the intersection of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and formal verification, and it is relevant to broader efforts in compositional reasoning systems and abstraction discovery.

## Related themes

- [[concepts/search-space-partitioning]]
- [[concepts/program-synthesis]]
- [[concepts/formal-verification]]
- [[concepts/invariant-inference]]
- [[concepts/symbolic-reasoning]]


## Related Concepts
- [[concepts/answer-set-programming-for-synthesis]]
- [[concepts/program-slicing]]
- [[concepts/compositional-reasoning]]
- [[concepts/syntax-guided-synthesis]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/llm-hybrid-reasoning]]
- [[concepts/formal-guarantees-in-learning]]
- [[concepts/specification-mining]]
- [[concepts/counterexample-guided-learning]]
- [[concepts/logical-deletion]]
