---
doc_type: short
full_text: sources/2605-26733-stabilizing-recurrent-dynamics-for-test-time-scalable-latent-reasoning-in-looped.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2391
focusopia_cluster_tags:
  - focusopia/cluster/stabilizing-recurrent-dynamics-for-test-time-scalable-latent-reasoning-in-looped-2391
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/stabilizing-recurrent-dynamics-for-test-time-scalable-latent-reasoning-in-looped-2391
---

# Stabilizing Recurrent Dynamics for Test-Time Scalable Latent Reasoning in Looped Language Models

**Source type:** arXiv paper  
**arXiv ID:** 2605.26733  
**Canonical URL:** https://arxiv.org/abs/2605.26733  
**PDF URL:** https://arxiv.org/pdf/2605.26733  
**Published:** 2026-05-26  
**Authors:** Xiao-Wen Yang, Ziyu Han, Xi-Hua Zhang, Wen-Da Wei, Jie-Jing Shao, Lan-Zhe Guo, Yu-Feng Li

## Summary

STARS studies why Looped Language Models can fail to scale at test time as recurrence depth increases. The work frames reasoning as uncertainty reduction and proposes convergence toward stable fixed points while preserving effectiveness. Its training framework uses Jacobian spectral-radius regularization with random loop sampling to stabilize recurrent dynamics, improving reliable test-time scaling and mitigating degradation at larger recurrence depths.

The looped-model framing shifts test-time scaling from longer output traces to repeated internal refinement.

## KB Placement

- Primary connection: [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/test-time-compute-control]], [[concepts/recurrent-reasoning]].
- Provenance: arXiv:2605.26733, published 2026-05-26, canonical URL https://arxiv.org/abs/2605.26733.
- Deduplication note: this note was imported from the manual paper list and keyed by arXiv ID plus OpenKB input hash.

## Reasoning-System Distinction

This source should be kept distinct from near neighbors in the KB: explicit chain-of-thought writes intermediate reasoning as text; latent reasoning moves some intermediate computation into hidden vectors or reserved tokens; looped or recurrent reasoning spends extra depth through repeated internal passes; dynamic control methods decide whether more reasoning is warranted for the current problem.

## Key Concepts

- [[concepts/latent-reasoning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/test-time-compute-control]]
- [[concepts/recurrent-reasoning]]
