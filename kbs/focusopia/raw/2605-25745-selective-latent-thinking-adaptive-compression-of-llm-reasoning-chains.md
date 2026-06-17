---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2260
focusopia_cluster_tags:
  - focusopia/cluster/selective-latent-thinking-adaptive-compression-of-llm-reasoning-chains-2260
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/selective-latent-thinking-adaptive-compression-of-llm-reasoning-chains-2260
---

# Selective Latent Thinking: Adaptive Compression of LLM Reasoning Chains

Source type: arXiv paper
arXiv ID: 2605.25745
Canonical URL: https://arxiv.org/abs/2605.25745
PDF URL: https://arxiv.org/pdf/2605.25745
Published: 2026-05-25
Authors: Hui Xie, Jie Liu, Ziyue Qiao, Joaquin Vanschore


## Abstract Digest

Explicit chain-of-thought (CoT) reasoning substantially improves the reasoning ability of large language models (LLMs), but incurs high inference cost due to lengthy autoregressive traces. Existing latent reasoning methods offer a promising alternative, yet they often treat reasoning as uniformly compressible, causing precision-critical intermediate steps to be overly compressed and thereby degrading reasoning accuracy. Selective Latent Thinking (SLT) selectively compresses redundant reasoning spans into latent representations while preserving precision-critical spans as explicit CoT. It uses a lightweight decoder to anticipate upcoming reasoning spans, confidence-based gating to select reliably compressible spans, and a three-stage training strategy combining span-level compression, reliability-aware prediction, and trajectory-level reinforcement learning. Experiments on four mathematical reasoning benchmarks report higher accuracy than latent reasoning baselines at comparable compression ratios and shorter reasoning chains relative to explicit CoT.

## KB Ingest Focus

- Capture the paper as a source note with its arXiv ID, title, authors, and canonical URL.
- Extract concepts around latent reasoning, chain-of-thought compression, reasoning efficiency, recurrent or memory-based inference, multimodal reasoning, and test-time compute control.
- Link this source to existing Focusopia concepts when equivalent concepts already exist rather than creating near-duplicate concepts.
- Preserve the distinction between textual CoT, continuous latent reasoning, discrete abstract tokens, looped recurrence, working-memory blocks, and dynamic reasoning-depth control.
