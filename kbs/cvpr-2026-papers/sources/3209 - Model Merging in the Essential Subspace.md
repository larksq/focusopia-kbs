---
doc_type: source
venue: CVPR 2026
paper_index: 3209
---

# 3209. Model Merging in the Essential Subspace

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Model_Merging_in_the_Essential_Subspace_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Model_Merging_in_the_Essential_Subspace_CVPR_2026_paper.pdf
- Authors: Li, Longhua, Qi, Lei, Tian, Qi, Geng, Xin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3209 - Model Merging in the Essential Subspace]]

## Concepts

- [[concepts/token-compression|Token Compression]]

## Abstract

Model merging aims to integrate multiple task-specific fine-tuned models derived from a shared
pre-trained checkpoint into a single multi-task model without additional training. Despite extensive
research, task interference remains a major obstacle that often undermines the performance of merged
models. In this paper, we propose ESM (Essential Subspace Merging) , a robust framework for
effective model merging. We begin by performing Principal Component Analysis (PCA) on feature shifts
induced by parameter updates. The resulting principal directions span an essential subspace that
dominantly influences feature representations. Each task's parameter update matrix is projected onto
its respective essential subspace for low-rank decomposition before merging. This methodology
mitigates inter-task interference while preserving core task-specific functionality. Furthermore, we
introduce a multi-level polarized scaling strategy that amplifies parameters containing critical
knowledge and suppresses redundant ones, preventing essential knowledge from being overwhelmed
during fusion. Extensive experiments across multiple task sets and model scales demonstrate that our
method achieves state-of-the-art performance in multi-task model merging.

