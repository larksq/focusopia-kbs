---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2342
focusopia_cluster_tags:
  - focusopia/cluster/onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation-2342
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation-2342
---

# OneVL: One-Step Latent Reasoning and Planning with Vision-Language Explanation

Source type: arXiv paper
arXiv ID: 2604.18486
Canonical URL: https://arxiv.org/abs/2604.18486
PDF URL: https://arxiv.org/pdf/2604.18486
Published: 2026-04-20
Authors: Jinghui Lu, Jiayi Guan, Zhijian Huang, Jinlong Li, Guang Li, Long Chen, et al.
Aliases: Xiaomi OneVL: One-Step Latent Reasoning and Planning with Vision-Language Explanation

## Abstract Digest

OneVL targets latency in vision-language-action autonomous-driving reasoning. It compresses reasoning into compact latent tokens supervised by both a language decoder that reconstructs text CoT and a visual world-model decoder that predicts future-frame tokens. The training pipeline aligns latents with trajectory, language, and visual objectives. At inference, auxiliary decoders are discarded and latent tokens are prefilled in one parallel pass, aiming for answer-only latency while preserving or improving accuracy.

## KB Ingest Focus

- Capture the paper as a source note with its arXiv ID, title, authors, and canonical URL.
- Extract concepts around latent reasoning, chain-of-thought compression, reasoning efficiency, recurrent or memory-based inference, multimodal reasoning, and test-time compute control.
- Link this source to existing Focusopia concepts when equivalent concepts already exist rather than creating near-duplicate concepts.
- Preserve the distinction between textual CoT, continuous latent reasoning, discrete abstract tokens, looped recurrence, working-memory blocks, and dynamic reasoning-depth control.
