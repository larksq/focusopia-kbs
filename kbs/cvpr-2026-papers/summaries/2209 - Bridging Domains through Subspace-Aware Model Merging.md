---
doc_type: short
full_text: sources/2209 - Bridging Domains through Subspace-Aware Model Merging.md
---

# 2209. Bridging Domains through Subspace-Aware Model Merging

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bridging Domains through Subspace-Aware Model Merging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chaves_Bridging_Domains_through_Subspace-Aware_Model_Merging_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chaves_Bridging_Domains_through_Subspace-Aware_Model_Merging_CVPR_2026_paper.pdf

## Abstract-backed summary

Model merging integrates multiple task-specific models into a single consolidated one. Recent
research has made progress in improving merging performance for in-distribution or multi-task
scenarios, but domain generalization in model merging remains underexplored. We investigate how
merging models fine-tuned on distinct domains affects generalization to unseen domains. Through an
analysis of parameter competition in the task matrix using singular value decomposition, we show
that merging models trained under different distribution shifts induces stronger conflicts between
their subspaces compared to traditional multi-task settings. To mitigate this issue, we propose
SCORE (Subspace COnflict-Resolving mErging), a method designed to alleviate such singular subspace
conflicts. SCORE finds a shared orthogonal basis by computing the principal components of the
concatenated leading singular vectors of all models. It then projects each task matrix into the
shared basis, pruning off-diagonal components to remove conflicting singular directions. SCORE
consistently outperforms, on average, existing model merging approaches in domain generalization
settings across a variety of architectures and model scales, demonstrating its effectiveness and
scalability.

## Key concepts

- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/2209 - Bridging Domains through Subspace-Aware Model Merging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chaves, Levy, Zhou, Chao, Burkholz, Rebekka, Valle, Eduardo, Avila, Sandra

