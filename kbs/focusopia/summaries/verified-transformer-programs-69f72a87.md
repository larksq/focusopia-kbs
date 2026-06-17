---
source_original_title: "Synthesis and Verification of Transformer Programs"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "verified-transformer-programs-69f72a87"
source_nickname: "Verified Transformer Programs"
doc_type: short
full_text: sources/verified-transformer-programs-69f72a87.md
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

# Verified Transformer Programs

This paper studies **C-RASP**, a simple programming language shown to capture concepts expressible by transformers, and develops methods for both **verifying** and **learning** such programs.

## Main contribution

The paper makes two linked contributions:

1. **Verification of C-RASPs**
   - It connects C-RASP verification to the verification of **synchronous dataflow programs in Lustre**.
   - This mapping allows the use of **state-of-the-art model checkers** and highly optimized **SMT solvers**.
   - The result is a practical verification pipeline for transformer-program-style representations.

2. **Learning C-RASPs from examples**
   - It introduces a new **local search** algorithm for learning a C-RASP program from examples.
   - This addresses the problem of synthesizing a program before verifying it.
   - The method is also useful when learning must respect extra constraints or partial specifications.

## Why it matters

The work sits at the intersection of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/transformer-programs]]. It is especially relevant to systems that try to combine neural models with explicit program structure and formal guarantees.

## Key ideas

- **C-RASP as a transformer program language**: a compact symbolic language that can represent transformer-like computations.
- **Formal verification through translation**: instead of verifying C-RASP directly, the paper leverages the mature ecosystem around [[concepts/lustre-model-checking]].
- **Search-based synthesis**: a pragmatic learning strategy using local search rather than only enumeration or gradient-based methods.
- **Constrained program learning**: supports learning from examples with a partial specification, which is useful in realistic synthesis settings.

## Demonstrated applications

The implementation is evaluated on C-RASP benchmarks from prior work, with emphasis on:

- **Transformer program optimization**
- **Constrained learning of transformer programs** based on partial specifications

## Relationship to broader themes

This paper aligns with broader research on [[concepts/dsl-growth]], [[concepts/symbolic-ai-hybrids]], and compositional reasoning systems such as DreamCoder-style approaches, where the goal is to discover or refine abstractions that make harder reasoning tasks tractable.

## Takeaway

The paper shows that transformer-like programs can be treated as formal objects: they can be **verified with model checking** and **learned with local search**, strengthening the bridge between neural computation and symbolic program reasoning.

## Related Concepts
- [[concepts/local-search-program-synthesis]]
- [[concepts/program-verification-via-model-checking]]
- [[concepts/deductive-program-synthesis]]
- [[concepts/heterogeneous-optimization]]
- [[concepts/search-amortization]]
- [[concepts/self-improving-search-loops]]
- [[concepts/abstraction-refinement]]
