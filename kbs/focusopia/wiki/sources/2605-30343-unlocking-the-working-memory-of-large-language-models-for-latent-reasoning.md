---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2350
focusopia_cluster_tags:
  - focusopia/cluster/unlocking-the-working-memory-of-large-language-models-for-latent-reasoning-2350
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unlocking-the-working-memory-of-large-language-models-for-latent-reasoning-2350
---

# Unlocking the Working Memory of Large Language Models for Latent Reasoning

Source type: arXiv paper
arXiv ID: 2605.30343
Canonical URL: https://arxiv.org/abs/2605.30343
PDF URL: https://arxiv.org/pdf/2605.30343
Published: 2026-05-28
Authors: Lukas Aichberger, Sepp Hochreiter


## Abstract Digest

Reasoning in Memory (RiM) replaces autoregressively generated reasoning steps with fixed sequences of special-token memory blocks. These memory blocks can be processed in a single forward pass and are trained through a two-stage curriculum: first grounding them by predicting explicit reasoning steps after each block, then discarding step-level supervision and refining final answers after memory blocks. Experiments across model families and sizes report competitive or better latent reasoning while avoiding generated thought traces.

## KB Ingest Focus

- Capture the paper as a source note with its arXiv ID, title, authors, and canonical URL.
- Extract concepts around latent reasoning, chain-of-thought compression, reasoning efficiency, recurrent or memory-based inference, multimodal reasoning, and test-time compute control.
- Link this source to existing Focusopia concepts when equivalent concepts already exist rather than creating near-duplicate concepts.
- Preserve the distinction between textual CoT, continuous latent reasoning, discrete abstract tokens, looped recurrence, working-memory blocks, and dynamic reasoning-depth control.
