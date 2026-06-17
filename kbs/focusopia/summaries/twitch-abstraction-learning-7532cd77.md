---
source_original_title: "Twitch: Learning Abstractions for Equational Theorem Proving"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "twitch-abstraction-learning-7532cd77"
source_nickname: "Twitch Abstraction Learning"
doc_type: short
full_text: sources/twitch-abstraction-learning-7532cd77.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/program-slicing-1983
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Twitch Abstraction Learning

## Overview
This paper presents **Twitch**, a system for automatically discovering reusable **term abstractions** for equational theorem proving. The core idea is to replace hand-crafted guidance about promising term or clause shapes with abstractions learned from proof data.

Twitch is built on top of **Stitch**, a tool originally designed for finding reusable library functions in [[concepts/program-synthesis]] tasks, and integrates with **Twee**, an equational theorem prover. The resulting system uses learned patterns to improve proof search in [[concepts/equational-reasoning]] and automated theorem proving more broadly.

## Main contribution
Twitch discovers useful abstractions in two ways:
1. From a **partial, failed proof** of the current conjecture.
2. From **successful proofs of other theorems** in the same domain.

These abstractions are term patterns that recur across relevant proofs, allowing the prover to focus on structures that are more likely to matter.

## Why this matters
Many automated reasoning systems depend on human expertise to suggest helpful term shapes or clause patterns. This paper shows that such guidance can be learned automatically, which is important for scaling symbolic reasoning systems and reducing manual engineering. The work connects to broader efforts in [[concepts/abstraction-learning]] and compositional reasoning.

## Method
- Uses Stitch-style pattern discovery to extract reusable abstractions.
- Extends Twee so that it can consume and exploit those abstractions during proof search.
- Can mine abstractions either from the current failed proof state or from related successful proofs.

## Results
The authors evaluate Twitch on **UEQ problems from TPTP** and report that:
- Twitch can prove **12 rating-1 problems**.
- It produces **significant speed-ups** on many additional problems.

This suggests that learned abstractions can both improve solver capability and make search more efficient.

## Key ideas
- **Abstract term shapes** are often reused across proofs.
- **Partial failures** can still be informative for discovering useful structures.
- **Cross-problem transfer** from successful proofs can help the prover generalize.
- Learned abstractions can act as a lightweight form of domain knowledge.

## Related themes
This work is relevant to:
- [[concepts/theorem-proving]]
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/abstraction-learning]]
- [[concepts/search-guidance]]

## Takeaway
Twitch shows that abstraction discovery can be used as a practical mechanism for improving equational theorem proving, especially when proof search benefits from reusable structural patterns rather than purely manual heuristics.

## Related Concepts
- [[concepts/llm-hybrid-reasoning]]
- [[concepts/memory-augmented-algorithms]]
- [[concepts/verifiable-stepwise-supervision]]
