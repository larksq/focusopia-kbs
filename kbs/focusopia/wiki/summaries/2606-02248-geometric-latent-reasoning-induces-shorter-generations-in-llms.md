---
doc_type: short
full_text: sources/2606-02248-geometric-latent-reasoning-induces-shorter-generations-in-llms.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2393
focusopia_cluster_tags:
  - focusopia/cluster/geometric-latent-reasoning-induces-shorter-generations-in-llms-2393
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/geometric-latent-reasoning-induces-shorter-generations-in-llms-2393
---

# Geometric Latent Reasoning Induces Shorter Generations in LLMs

**Source type:** arXiv paper  
**arXiv ID:** 2606.02248  
**Canonical URL:** https://arxiv.org/abs/2606.02248  
**PDF URL:** https://arxiv.org/pdf/2606.02248  
**Published:** 2026-06-01  
**Authors:** Shashi Kumar, Yacouba Kaloga, Petr Motlicek, Ina Kodrasi, Andrea Cavallaro

## Summary

This paper formulates latent reasoning as a geometric path-approximation problem in a pretrained token-embedding space. Geometric Latent Reasoning (GLR) learns iterative direction updates with a lightweight transition head, using textual chain-of-thought traces as anchors while permitting continuous deviations from exact token embeddings. Experiments with Qwen3 models on mathematical reasoning benchmarks report that replacing early explicit reasoning with latent steps induces shorter generations without an explicit length objective, exposing a tradeoff among latent compute budget, output length, and accuracy.



## KB Placement

- Primary connection: [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/test-time-compute-control]], [[concepts/geometry-adaptive-token-compression]].
- Provenance: arXiv:2606.02248, published 2026-06-01, canonical URL https://arxiv.org/abs/2606.02248.
- Deduplication note: this note was imported from the manual paper list and keyed by arXiv ID plus OpenKB input hash.

## Reasoning-System Distinction

This source should be kept distinct from near neighbors in the KB: explicit chain-of-thought writes intermediate reasoning as text; latent reasoning moves some intermediate computation into hidden vectors or reserved tokens; looped or recurrent reasoning spends extra depth through repeated internal passes; dynamic control methods decide whether more reasoning is warranted for the current problem.

## Key Concepts

- [[concepts/latent-reasoning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/test-time-compute-control]]
- [[concepts/geometry-adaptive-token-compression]]
