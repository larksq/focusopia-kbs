---
doc_type: short
full_text: sources/2139 - HeSS - Head Sensitivity Score for Sparsity Redistribution in VGGT.md
---

# 2139. HeSS: Head Sensitivity Score for Sparsity Redistribution in VGGT

**Source type:** CVPR 2026 accepted paper
**Paper title:** HeSS: Head Sensitivity Score for Sparsity Redistribution in VGGT
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_HeSS_Head_Sensitivity_Score_for_Sparsity_Redistribution_in_VGGT_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_HeSS_Head_Sensitivity_Score_for_Sparsity_Redistribution_in_VGGT_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual Geometry Grounded Transformer (VGGT) has advanced 3D vision, yet its global attention layers
suffer from quadratic computational costs that hinder scalability. Several sparsification-based
acceleration techniques have been proposed to alleviate this issue, but they often suffer from
substantial accuracy degradation. We hypothesize that the accuracy degradation stems from the
heterogeneity in head-wise sparsification sensitivity, as the existing methods apply a uniform
sparsity pattern across all heads. Motivated by this hypothesis, we present a two-stage
sparsification pipeline that effectively quantifies and exploits headwise sparsification
sensitivity. In the first stage, we measure head-wise sparsification sensitivity using a novel
metric, the Head Sensitivity Score (HeSS), which approximates the Hessian with respect to two
distinct error terms on a small calibration set. In the inference stage, we perform HeSS-Guided
Sparsification, leveraging the pre-computed HeSS to reallocate the total attention budget-assigning
denser attention to sensitive heads and sparser attention to more robust ones. We demonstrate that
HeSS effectively captures head-wise sparsification sensitivity and empirically confirm that
attention heads in the global attention layers exhibit heterogeneous sensitivity characteristics.
Extensive experiments further show that our method effectively mitigates performance degradation
under high sparsity, demonstrating strong robustness across varying sparsification levels. Code is
available at https://github.com/libary753/HeSS.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]

## Source note

- [[sources/2139 - HeSS - Head Sensitivity Score for Sparsity Redistribution in VGGT]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Yongsung, Song, Wooseok, Lew, Jaihyun, Hwangbo, Hun, Lee, Jaehoon, Yoon, Sungroh

