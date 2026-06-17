---
doc_type: short
full_text: sources/2605-30343-unlocking-the-working-memory-of-large-language-models-for-latent-reasoning.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2392
focusopia_cluster_tags:
  - focusopia/cluster/unlocking-the-working-memory-of-large-language-models-for-latent-reasoning-2392
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unlocking-the-working-memory-of-large-language-models-for-latent-reasoning-2392
---

# Unlocking the Working Memory of Large Language Models for Latent Reasoning

**Source type:** arXiv paper  
**arXiv ID:** 2605.30343  
**Canonical URL:** https://arxiv.org/abs/2605.30343  
**PDF URL:** https://arxiv.org/pdf/2605.30343  
**Published:** 2026-05-28  
**Authors:** Lukas Aichberger, Sepp Hochreiter

## Summary

Reasoning in Memory (RiM) replaces autoregressively generated reasoning steps with fixed sequences of special-token memory blocks. These memory blocks can be processed in a single forward pass and are trained through a two-stage curriculum: first grounding them by predicting explicit reasoning steps after each block, then discarding step-level supervision and refining final answers after memory blocks. Experiments across model families and sizes report competitive or better latent reasoning while avoiding generated thought traces.

The working-memory framing separates internal computation from user-visible explanation, making it a key counterpart to explicit CoT.

## KB Placement

- Primary connection: [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/test-time-compute-control]], [[concepts/working-memory-in-language-models]].
- Provenance: arXiv:2605.30343, published 2026-05-28, canonical URL https://arxiv.org/abs/2605.30343.
- Deduplication note: this note was imported from the manual paper list and keyed by arXiv ID plus OpenKB input hash.

## Reasoning-System Distinction

This source should be kept distinct from near neighbors in the KB: explicit chain-of-thought writes intermediate reasoning as text; latent reasoning moves some intermediate computation into hidden vectors or reserved tokens; looped or recurrent reasoning spends extra depth through repeated internal passes; dynamic control methods decide whether more reasoning is warranted for the current problem.

## Key Concepts

- [[concepts/latent-reasoning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/test-time-compute-control]]
- [[concepts/working-memory-in-language-models]]
