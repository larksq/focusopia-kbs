---
doc_type: short
full_text: sources/0826 - Co-Me - Confidence Guided Token Merging for Visual Geometric Transformers.md
---

# 0826. Co-Me: Confidence Guided Token Merging for Visual Geometric Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Co-Me: Confidence Guided Token Merging for Visual Geometric Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Co-Me_Confidence_Guided_Token_Merging_for_Visual_Geometric_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Co-Me_Confidence_Guided_Token_Merging_for_Visual_Geometric_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose Confidence-Guided Token Merging (Co-Me), an acceleration mechanism for visual geometric
transformers without retraining or finetuning the base model. Co-Me distilled a light-weight
confidence predictor to rank tokens by uncertainty and selectively merge low-confidence ones,
effectively reducing computation while maintaining spatial coverage. Compared to similarity-based
merging or pruning, the confidence signal in Co-Me reliably indicates regions emphasized by the
transformer, enabling substantial acceleration without degrading performance. Co-Me applies
seamlessly to various multi-view and streaming visual geometric transformers, achieving speedups
that scale with sequence length. When applied to VGGT and Pi3, Co-Me achieves up to 21.5x and 20.4x
speedup, making visual geometric transformers practical for real-time 3D perception and
reconstruction.

## Key concepts

- [[concepts/token-compression|Token Compression]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]
- [[concepts/visual-token-compression|Visual Token Compression]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/0826 - Co-Me - Confidence Guided Token Merging for Visual Geometric Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yutian, Qiu, Yuheng, Li, Ruogu, Patrikar, Jay, Scherer, Sebastian

