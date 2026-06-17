---
doc_type: short
full_text: sources/2604-22709-thinking-without-words-efficient-latent-reasoning-with-abstract-chain-of-thought.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2387
focusopia_cluster_tags:
  - focusopia/cluster/thinking-without-words-efficient-latent-reasoning-with-abstract-chain-of-thought-2387
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/thinking-without-words-efficient-latent-reasoning-with-abstract-chain-of-thought-2387
---

# Thinking Without Words: Efficient Latent Reasoning with Abstract Chain-of-Thought

**Source type:** arXiv paper  
**arXiv ID:** 2604.22709  
**Canonical URL:** https://arxiv.org/abs/2604.22709  
**PDF URL:** https://arxiv.org/pdf/2604.22709  
**Published:** 2026-04-24  
**Authors:** Keshav Ramji, Tahira Naseem, Ramon Fernandez Astudillo

## Summary

Abstract Chain-of-Thought replaces natural-language CoT with a short sequence of reserved-vocabulary abstract tokens. The method warms up the abstract vocabulary by alternating bottlenecked supervised fine-tuning from verbal CoT and self-distillation with constrained decoding, then optimizes abstract sequences with reinforcement learning. The paper reports substantially fewer reasoning tokens with comparable performance across mathematical reasoning, instruction following, and multi-hop reasoning.



## KB Placement

- Primary connection: [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/test-time-compute-control]], [[concepts/discrete-abstract-tokens]].
- Provenance: arXiv:2604.22709, published 2026-04-24, canonical URL https://arxiv.org/abs/2604.22709.
- Deduplication note: this note was imported from the manual paper list and keyed by arXiv ID plus OpenKB input hash.

## Reasoning-System Distinction

This source should be kept distinct from near neighbors in the KB: explicit chain-of-thought writes intermediate reasoning as text; latent reasoning moves some intermediate computation into hidden vectors or reserved tokens; looped or recurrent reasoning spends extra depth through repeated internal passes; dynamic control methods decide whether more reasoning is warranted for the current problem.

## Key Concepts

- [[concepts/latent-reasoning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/test-time-compute-control]]
- [[concepts/discrete-abstract-tokens]]
