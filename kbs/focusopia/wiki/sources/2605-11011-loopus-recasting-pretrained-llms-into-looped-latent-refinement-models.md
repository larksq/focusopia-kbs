---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2347
focusopia_cluster_tags:
  - focusopia/cluster/loopus-recasting-pretrained-llms-into-looped-latent-refinement-models-2347
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/loopus-recasting-pretrained-llms-into-looped-latent-refinement-models-2347
---

# LoopUS: Recasting Pretrained LLMs into Looped Latent Refinement Models

Source type: arXiv paper
arXiv ID: 2605.11011
Canonical URL: https://arxiv.org/abs/2605.11011
PDF URL: https://arxiv.org/pdf/2605.11011
Published: 2026-05-10
Authors: Taekhyun Park, Yongjae Lee, Dohee Kim, Hyerim Bae


## Abstract Digest

LoopUS converts a standard pretrained LLM into a looped latent-refinement architecture without training recurrent models from scratch. It decomposes the model into an encoder, looped reasoning block, and decoder, adding input-dependent selective gating, random deep supervision, and a confidence head for adaptive early exit. The goal is stable latent looping that improves reasoning performance without extending generated traces or disrupting pretrained capabilities.

## KB Ingest Focus

- Capture the paper as a source note with its arXiv ID, title, authors, and canonical URL.
- Extract concepts around latent reasoning, chain-of-thought compression, reasoning efficiency, recurrent or memory-based inference, multimodal reasoning, and test-time compute control.
- Link this source to existing Focusopia concepts when equivalent concepts already exist rather than creating near-duplicate concepts.
- Preserve the distinction between textual CoT, continuous latent reasoning, discrete abstract tokens, looped recurrence, working-memory blocks, and dynamic reasoning-depth control.
