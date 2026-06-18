---
sources: [summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG.md]
brief: A method for combining model updates while reducing interference between them.
---

# Orthogonal Parameter Merging

## Definition
Orthogonal parameter merging is a strategy for combining multiple parameter updates so that each new update adds information with minimal conflict with what has already been merged. The goal is to preserve useful contributions from different sources while reducing redundancy and destructive interference.

## Why it matters
When model updates come from multiple passages, tasks, or experts, direct merging can cause overlap in the same parameter directions. This can blur or overwrite useful information. Orthogonal merging addresses that problem by projecting updates into directions that are less aligned with previous ones, helping the combined model remain stable and efficient.

## In MergePRAG
In [[summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG]], orthogonal parameter merging is the mechanism used to combine **passage experts** across multiple retrieval hops. MergePRAG applies the **Gram–Schmidt process** to make new passage-derived updates more orthogonal to earlier ones, which reduces conflict during continual integration of retrieved evidence.

This is especially important in multi-hop parametric RAG, where the model must absorb several retrieved passages sequentially instead of relying on a single retrieval step. Orthogonal merging helps the system accumulate knowledge across hops without letting later updates overwrite earlier useful information.

## Core properties
- **Conflict reduction**: minimizes overlap between updates.
- **Sequential compatibility**: supports continual merging across multiple retrieval hops.
- **Efficiency**: helps encode more information in a controlled parameter budget.
- **Stability**: reduces interference among passage experts and can improve downstream reasoning.

## Related ideas
- [[concepts/retrieval-augmented-generation]]
- [[concepts/parametric-knowledge-adaptation]]
- [[concepts/multi-hop-reasoning]]
- [[concepts/knowledge-editing]]
- [[concepts/passage-experts]]
- [[concepts/gram-schmidt-orthogonalization]]