---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2263
focusopia_cluster_tags:
  - focusopia/cluster/geometric-latent-reasoning-induces-shorter-generations-in-llms-2263
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/geometric-latent-reasoning-induces-shorter-generations-in-llms-2263
---

# Geometric Latent Reasoning Induces Shorter Generations in LLMs

Source type: arXiv paper
arXiv ID: 2606.02248
Canonical URL: https://arxiv.org/abs/2606.02248
PDF URL: https://arxiv.org/pdf/2606.02248
Published: 2026-06-01
Authors: Shashi Kumar, Yacouba Kaloga, Petr Motlicek, Ina Kodrasi, Andrea Cavallaro


## Abstract Digest

This paper formulates latent reasoning as a geometric path-approximation problem in a pretrained token-embedding space. Geometric Latent Reasoning (GLR) learns iterative direction updates with a lightweight transition head, using textual chain-of-thought traces as anchors while permitting continuous deviations from exact token embeddings. Experiments with Qwen3 models on mathematical reasoning benchmarks report that replacing early explicit reasoning with latent steps induces shorter generations without an explicit length objective, exposing a tradeoff among latent compute budget, output length, and accuracy.

## KB Ingest Focus

- Capture the paper as a source note with its arXiv ID, title, authors, and canonical URL.
- Extract concepts around latent reasoning, chain-of-thought compression, reasoning efficiency, recurrent or memory-based inference, multimodal reasoning, and test-time compute control.
- Link this source to existing Focusopia concepts when equivalent concepts already exist rather than creating near-duplicate concepts.
- Preserve the distinction between textual CoT, continuous latent reasoning, discrete abstract tokens, looped recurrence, working-memory blocks, and dynamic reasoning-depth control.
