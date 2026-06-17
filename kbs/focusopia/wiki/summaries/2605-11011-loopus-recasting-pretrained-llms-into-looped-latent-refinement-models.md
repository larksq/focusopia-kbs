---
doc_type: short
full_text: sources/2605-11011-loopus-recasting-pretrained-llms-into-looped-latent-refinement-models.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2389
focusopia_cluster_tags:
  - focusopia/cluster/loopus-recasting-pretrained-llms-into-looped-latent-refinement-models-2389
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/loopus-recasting-pretrained-llms-into-looped-latent-refinement-models-2389
---

# LoopUS: Recasting Pretrained LLMs into Looped Latent Refinement Models

**Source type:** arXiv paper  
**arXiv ID:** 2605.11011  
**Canonical URL:** https://arxiv.org/abs/2605.11011  
**PDF URL:** https://arxiv.org/pdf/2605.11011  
**Published:** 2026-05-10  
**Authors:** Taekhyun Park, Yongjae Lee, Dohee Kim, Hyerim Bae

## Summary

LoopUS converts a standard pretrained LLM into a looped latent-refinement architecture without training recurrent models from scratch. It decomposes the model into an encoder, looped reasoning block, and decoder, adding input-dependent selective gating, random deep supervision, and a confidence head for adaptive early exit. The goal is stable latent looping that improves reasoning performance without extending generated traces or disrupting pretrained capabilities.

The looped-model framing shifts test-time scaling from longer output traces to repeated internal refinement.

## KB Placement

- Primary connection: [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/test-time-compute-control]], [[concepts/recurrent-reasoning]].
- Provenance: arXiv:2605.11011, published 2026-05-10, canonical URL https://arxiv.org/abs/2605.11011.
- Deduplication note: this note was imported from the manual paper list and keyed by arXiv ID plus OpenKB input hash.

## Reasoning-System Distinction

This source should be kept distinct from near neighbors in the KB: explicit chain-of-thought writes intermediate reasoning as text; latent reasoning moves some intermediate computation into hidden vectors or reserved tokens; looped or recurrent reasoning spends extra depth through repeated internal passes; dynamic control methods decide whether more reasoning is warranted for the current problem.

## Key Concepts

- [[concepts/latent-reasoning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/test-time-compute-control]]
- [[concepts/recurrent-reasoning]]
