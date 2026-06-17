---
source_original_title: "Neurosymbolic Language Reasoning as Satisfiability Modulo Theory"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "neurosymbolic-smt-reasoning-fc67724a"
source_nickname: "Neurosymbolic SMT Reasoning"
doc_type: short
full_text: sources/neurosymbolic-smt-reasoning-fc67724a.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/penalty-methods-2248
---

# Neurosymbolic SMT Reasoning

This paper introduces **Logitext**, a neurosymbolic language for reasoning over natural-language documents with partial logical structure. The core idea is to treat document constraints as **natural language text constraints (NLTCs)** and integrate them with **satisfiability modulo theory (SMT)** solving, so that an LLM can participate in structured reasoning without requiring everything to be fully formalized.

## Main contribution

The paper argues that many real-world reasoning tasks sit between free-form language understanding and fully symbolic tasks like mathematics or program synthesis. Existing neurosymbolic systems work well when the problem can be translated into complete formal structure, but they struggle with documents where only some constraints are explicit. Logitext addresses this gap by making partial logical structure first-class.

## Key ideas

- **Natural language as constrained structure**: Documents are represented using NLTCs that capture meaningful textual conditions.
- **LLM + SMT integration**: LLMs are used to evaluate constraints, while an SMT solver handles consistency and joint reasoning.
- **Partial formalization**: The approach is designed for cases where only part of the document can be mapped to precise logic.
- **Beyond classic neurosymbolic settings**: The method extends neurosymbolic reasoning beyond domains that are already fully symbolic, such as arithmetic or program synthesis.

## Findings

The system is evaluated on:

- a new **content moderation benchmark**
- **LegalBench**
- **Super-Natural Instructions**

Across these tasks, Logitext improves both **accuracy** and **coverage**, suggesting that the SMT-based formulation helps the model reason more reliably over semi-structured language.

## Why it matters

This work is notable because it reframes LLM-based reasoning itself as something that can be treated as an SMT theory. That makes it relevant to broader efforts in [[concepts/neurosymbolic-reasoning]], [[concepts/satisfiability-modulo-theory]], and structured problem solving where abstractions must emerge from messy natural language rather than clean formal specifications.

## Related themes

- [[concepts/symbolic-reasoning]]
- [[concepts/llm-hybrid-systems]]
- [[concepts/program-synthesis]]
- [[concepts/structured-reasoning]]
- [[concepts/content-moderation-benchmarks]]

## Source metadata

- **Authors**: Hyunseok Oh, Sam Stern, Youngki Lee, Matthai Philipose
- **Published**: 2026-02-20
- **Source**: arXiv
- **Topic**: Program synthesis, symbolic reasoning, and ARC-style problem solving

## Related Concepts
- [[concepts/partial-formalization]]
- [[concepts/compositional-reasoning]]
- [[concepts/abstraction-learning]]
- [[concepts/checker-in-the-loop-refinement]]
- [[concepts/temporal-logic-synthesis]]
- [[concepts/safety-verification]]
- [[concepts/reachability-based-verification]]
