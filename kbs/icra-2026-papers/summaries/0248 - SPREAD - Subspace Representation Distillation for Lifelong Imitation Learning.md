---
doc_type: short
full_text: sources/0248 - SPREAD - Subspace Representation Distillation for Lifelong Imitation Learning.md
---

# 0248. SPREAD: Subspace Representation Distillation for Lifelong Imitation Learning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SPREAD: Subspace Representation Distillation for Lifelong Imitation Learning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.08763v1
- PDF: https://arxiv.org/pdf/2603.08763v1

## Abstract-backed summary

A key challenge in lifelong imitation learning (LIL) is enabling agents to acquire new skills from
expert demonstrations while retaining prior knowledge. This requires preserving the low-dimensional
manifolds and geometric structures that underlie task representations across sequential learning.
Existing distillation methods, which rely on L2-norm feature matching in raw feature space, are
sensitive to noise and high-dimensional variability, often failing to preserve intrinsic task
manifolds. To address this, we introduce SPREAD, a geometry-preserving framework that employs
singular value decomposition (SVD) to align policy representations across tasks within low-rank
subspaces. This alignment maintains the underlying geometry of multimodal features, facilitating
stable transfer, robustness, and generalization. Additionally, we propose a confidence-guided
distillation strategy that applies a Kullback-Leibler divergence loss restricted to the top-M most
confident action samples, emphasizing reliable modes and improving optimization stability.
Experiments on the LIBERO, lifelong imitation learning benchmark, show that SPREAD substantially
improves knowledge transfer, mitigates catastrophic forgetting, and achieves state-of-the-art
performance.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/key-challenge|Key Challenge]]

## Source note

- [[sources/0248 - SPREAD - Subspace Representation Distillation for Lifelong Imitation Learning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Kaushik Roy, Giovanni D'urso, Nicholas Lawrance, Brendan Tidd, Peyman Moghadam

