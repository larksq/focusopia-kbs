---
source_original_title: "Implementing Dependent Type Theory Inhabitation and Unification"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "dependent-type-unification-753b1bd6"
source_nickname: "Dependent Type Unification"
doc_type: short
full_text: sources/dependent-type-unification-753b1bd6.md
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

# Dependent Type Unification

This paper presents **Canonical-min**, a **sound and complete** solver for **inhabitation** and **unification** in **dependent type theory**, implemented in **185 lines of Lean code**. The work is aimed at problems that matter for both **theorem proving** and **program synthesis**.

## Key ideas

- **Dependent type theory as a reasoning foundation**: The paper treats dependent type theory as the substrate for modern proof assistants and symbolic reasoning systems.
- **Inhabitation and unification**: It focuses on two classic undecidable problems that are central to proving propositions and synthesizing programs.
- **Canonical-min solver**: The main contribution is a compact solver that is both **sound** and **complete**, showing that a small implementation can still capture the needed reasoning power.
- **Lean-based implementation**: The solver is implemented in Lean, with the type checker reworked through a **monadic framework** to make it usable as an efficient solver rather than only a verifier.
- **Benchmarking**: The paper introduces **DTTBench**, a benchmark suite for evaluating type inhabitation in dependent type theory.

## Why it matters

This work sits at the intersection of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/theorem-proving]]. It suggests that relatively small but carefully structured solvers can handle expressive logical reasoning tasks that are usually associated with large proof engines.

The monadic transformation of the type checker is also relevant to [[concepts/unification]] and solver engineering more broadly, because it shows how a checker can be adapted into a performant search procedure.

## Notable contributions

1. A compact, formal solver for dependent type theory inhabitation.
2. A completeness-oriented treatment of unification in the same setting.
3. A practical Lean implementation that demonstrates the approach.
4. A benchmark, DTTBench, for measuring progress on dependent type inhabitation.

## Related concepts

- [[concepts/dependent-type-theory]]
- [[concepts/unification]]
- [[concepts/theorem-proving]]
- [[concepts/program-synthesis]]
- [[concepts/benchmarking]]
- [[concepts/solver-design]]

## Related Concepts
- [[concepts/deductive-program-synthesis]]
- [[concepts/specification-completeness]]
- [[concepts/compositional-generalization]]
- [[concepts/knowledge-transfer-methods]]
- [[concepts/search-amortization]]
