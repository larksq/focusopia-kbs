---
doc_type: short
full_text: sources/2605-25745-selective-latent-thinking-adaptive-compression-of-llm-reasoning-chains.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2390
focusopia_cluster_tags:
  - focusopia/cluster/selective-latent-thinking-adaptive-compression-of-llm-reasoning-chains-2390
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/selective-latent-thinking-adaptive-compression-of-llm-reasoning-chains-2390
---

# Selective Latent Thinking: Adaptive Compression of LLM Reasoning Chains

**Source type:** arXiv paper  
**arXiv ID:** 2605.25745  
**Canonical URL:** https://arxiv.org/abs/2605.25745  
**PDF URL:** https://arxiv.org/pdf/2605.25745  
**Published:** 2026-05-25  
**Authors:** Hui Xie, Jie Liu, Ziyue Qiao, Joaquin Vanschore

## Summary

Explicit chain-of-thought (CoT) reasoning substantially improves the reasoning ability of large language models (LLMs), but incurs high inference cost due to lengthy autoregressive traces. Existing latent reasoning methods offer a promising alternative, yet they often treat reasoning as uniformly compressible, causing precision-critical intermediate steps to be overly compressed and thereby degrading reasoning accuracy. Selective Latent Thinking (SLT) selectively compresses redundant reasoning spans into latent representations while preserving precision-critical spans as explicit CoT. It uses a lightweight decoder to anticipate upcoming reasoning spans, confidence-based gating to select reliably compressible spans, and a three-stage training strategy combining span-level compression, reliability-aware prediction, and trajectory-level reinforcement learning. Experiments on four mathematical reasoning benchmarks report higher accuracy than latent reasoning baselines at comparable compression ratios and shorter reasoning chains relative to explicit CoT.



## KB Placement

- Primary connection: [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/test-time-compute-control]].
- Provenance: arXiv:2605.25745, published 2026-05-25, canonical URL https://arxiv.org/abs/2605.25745.
- Deduplication note: this note was imported from the manual paper list and keyed by arXiv ID plus OpenKB input hash.

## Reasoning-System Distinction

This source should be kept distinct from near neighbors in the KB: explicit chain-of-thought writes intermediate reasoning as text; latent reasoning moves some intermediate computation into hidden vectors or reserved tokens; looped or recurrent reasoning spends extra depth through repeated internal passes; dynamic control methods decide whether more reasoning is warranted for the current problem.

## Key Concepts

- [[concepts/latent-reasoning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/test-time-compute-control]]
