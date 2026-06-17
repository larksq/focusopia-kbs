---
doc_type: short
full_text: sources/2605-09853-exploration-driven-optimization-for-test-time-large-language-model-reasoning.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2388
focusopia_cluster_tags:
  - focusopia/cluster/exploration-driven-optimization-for-test-time-large-language-model-reasoning-2388
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/exploration-driven-optimization-for-test-time-large-language-model-reasoning-2388
---

# Exploration-Driven Optimization for Test-Time Large Language Model Reasoning

**Source type:** arXiv paper  
**arXiv ID:** 2605.09853  
**Canonical URL:** https://arxiv.org/abs/2605.09853  
**PDF URL:** https://arxiv.org/pdf/2605.09853  
**Published:** 2026-05-11  
**Authors:** Changhao Li, Yuchen Zhuang, Chenxiao Gao, Haotian Sun, Rushi Qiang, Chao Zhang, Bo Dai

## Summary

Exploration-Driven Optimization (EDO) addresses a tension between inference-time reasoning, which benefits from diverse sampling, and RL-style post-training, which can sharpen distributions and reduce diversity. EDO adds exploration objectives to iterative Direct Preference Optimization and Group Relative Policy Optimization. The resulting ED-iDPO and ED-GRPO preserve entropy, improve solution diversity, stabilize training, and improve reasoning performance when paired with test-time computation such as self-consistency.

Its contribution is not a latent representation itself, but a training objective that preserves diverse reasoning paths for test-time compute.

## KB Placement

- Primary connection: [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/test-time-compute-control]], [[concepts/synthetic-reasoning-data]], [[concepts/reasoning-trajectory-search]].
- Provenance: arXiv:2605.09853, published 2026-05-11, canonical URL https://arxiv.org/abs/2605.09853.
- Deduplication note: this note was imported from the manual paper list and keyed by arXiv ID plus OpenKB input hash.

## Reasoning-System Distinction

This source should be kept distinct from near neighbors in the KB: explicit chain-of-thought writes intermediate reasoning as text; latent reasoning moves some intermediate computation into hidden vectors or reserved tokens; looped or recurrent reasoning spends extra depth through repeated internal passes; dynamic control methods decide whether more reasoning is warranted for the current problem.

## Key Concepts

- [[concepts/latent-reasoning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/test-time-compute-control]]
- [[concepts/synthetic-reasoning-data]]
- [[concepts/reasoning-trajectory-search]]
