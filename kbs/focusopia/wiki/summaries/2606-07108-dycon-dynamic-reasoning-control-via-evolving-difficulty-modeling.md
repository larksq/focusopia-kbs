---
doc_type: short
full_text: sources/2606-07108-dycon-dynamic-reasoning-control-via-evolving-difficulty-modeling.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2395
focusopia_cluster_tags:
  - focusopia/cluster/dycon-dynamic-reasoning-control-via-evolving-difficulty-modeling-2395
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/dycon-dynamic-reasoning-control-via-evolving-difficulty-modeling-2395
---

# DyCon: Dynamic Reasoning Control via Evolving Difficulty Modeling

**Source type:** arXiv paper  
**arXiv ID:** 2606.07108  
**Canonical URL:** https://arxiv.org/abs/2606.07108  
**PDF URL:** https://arxiv.org/pdf/2606.07108  
**Published:** 2026-06-05  
**Authors:** Tengyao Tu, Yulin Li, Hui-Ling Zhen, Libo Qin, Zhoujun Wei, Jinghua Piao, Zhuotao Tian, Yong Li, Min Zhang

## Summary

DyCon is a training-free framework for controlling reasoning depth in large reasoning models. It observes that problem difficulty evolves during reasoning and is linearly encoded in step-level embeddings. DyCon uses latent step-level representations to model evolving task difficulty and dynamically stop or continue reasoning to reduce overthinking. Experiments across models, math reasoning, QA, and coding benchmarks report reduced redundant steps without sacrificing accuracy.



## KB Placement

- Primary connection: [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/test-time-compute-control]], [[concepts/dynamic-reasoning-control]].
- Provenance: arXiv:2606.07108, published 2026-06-05, canonical URL https://arxiv.org/abs/2606.07108.
- Deduplication note: this note was imported from the manual paper list and keyed by arXiv ID plus OpenKB input hash.

## Reasoning-System Distinction

This source should be kept distinct from near neighbors in the KB: explicit chain-of-thought writes intermediate reasoning as text; latent reasoning moves some intermediate computation into hidden vectors or reserved tokens; looped or recurrent reasoning spends extra depth through repeated internal passes; dynamic control methods decide whether more reasoning is warranted for the current problem.

## Key Concepts

- [[concepts/latent-reasoning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/test-time-compute-control]]
- [[concepts/dynamic-reasoning-control]]
