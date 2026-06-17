---
sources: [summaries/asp-formula-synthesis-9d7fb6bf.md, summaries/compiler-in-the-loop-math-f30cf18c.md]
brief: A reasoning-based filter that removes logically incorrect candidates.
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

# Logical Deletion

## Definition
**Logical deletion** is a reasoning-and-filtering step that removes candidate outputs that do not hold up under logical scrutiny, while retaining candidates that remain logically correct.

In the context of LLM-based specification generation, it acts as a post-processing stage: the model first proposes candidate specifications, then logical deletion evaluates them for internal consistency and semantic validity before they are kept.

## Why it matters
LLMs can generate plausible-looking specifications that are still subtly wrong. In addition, external verification tools may reject candidates that are actually correct. Logical deletion is designed to reduce both problems by using the LLM’s own reasoning ability to filter the candidate set more carefully.

This makes it a useful pattern for [[concepts/llm-hybrid-reasoning]] systems that combine generation with verification or symbolic checking.

## How it appears in the source document
In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0207__enhancing-llm-based-specification-generation-via-program-slicing-and-logical-del]], logical deletion is one of two core stages in the proposed SLD-Spec pipeline:

1. **Program slicing** breaks a target function into smaller code slices.
2. **Logical deletion** uses LLM reasoning to filter candidate specifications and keep the logically correct ones.

The paper reports that logical deletion plays a key role in improving **verification success rates**, complementing program slicing, which mainly improves **relevance** and **completeness**.

## Key characteristics
- **Filter, not generator:** it does not create the initial candidates; it removes weak ones.
- **Logic-aware:** it depends on semantic consistency rather than surface plausibility.
- **Verification-friendly:** it helps preserve candidates that might otherwise be discarded too aggressively.
- **LLM-assisted:** the deletion decision is itself guided by model reasoning.

## Relationship to nearby concepts
- [[concepts/specification-generation]] — logical deletion is a refinement step for specification candidates.
- [[concepts/program-slicing]] — often paired with logical deletion to improve local understanding before filtering.
- [[concepts/symbolic-reasoning]] — shares the goal of enforcing correctness through structured logical checks.
- [[concepts/program-synthesis]] — appears in synthesis pipelines where candidate programs or specs need validation.

## Intuition
Think of logical deletion as a quality-control layer: the model can be imaginative in generating candidates, but this stage asks, “Which of these options still makes sense when we reason about the program carefully?”

That makes it especially valuable in harder control-flow settings where naive generation and brittle verification both struggle.

See also: [[summaries/compiler-in-the-loop-math-f30cf18c]]

See also: [[summaries/asp-formula-synthesis-9d7fb6bf]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0350__scaling-code-assisted-chain-of-thoughts-and-instructions-for-model-reasoning]]