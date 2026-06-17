---
doc_type: source
venue: CVPR 2026
paper_index: 1769
---

# 1769. Beyond Binary Contrast: Modeling Continuous Skeleton Action Spaces with Transitional Anchors

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_Beyond_Binary_Contrast_Modeling_Continuous_Skeleton_Action_Spaces_with_Transitional_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_Beyond_Binary_Contrast_Modeling_Continuous_Skeleton_Action_Spaces_with_Transitional_CVPR_2026_paper.pdf
- Authors: Feng, Yingjie, Wang, Yi, Wang, Jiaze, Liu, Anfeng, Tian, Zhuotao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1769 - Beyond Binary Contrast - Modeling Continuous Skeleton Action Spaces with Transitional Anchors]]

## Concepts

- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Self-supervised contrastive learning has emerged as a powerful paradigm for skeleton-based action
recognition by enforcing consistency in the embedding space. However, existing methods rely on
binary contrastive objectives that overlook the intrinsic continuity of human motion, resulting in
fragmented feature clusters and rigid class boundaries. To address these limitations, we propose
TranCLR, a Transitional anchor-based Contrastive Learning framework that captures the continuous
geometry of the action space. Specifically, the proposed Action Transitional Anchor Construction
(ATAC) explicitly models the geometric structure of transitional states to enhance the model's
perception of motion continuity. Building upon these anchors, a Multi-Level Geometric Manifold
Calibration (MGMC) mechanism is introduced to adaptively calibrate the action manifold across
multiple levels of continuity, yielding a smoother and more discriminative representation space.
Extensive experiments on the NTU RGB+D, NTU RGB+D 120 and PKU-MMD datasets demonstrate that TranCLR
achieves superior accuracy and calibration performance, effectively learning continuous and
uncertainty-aware skeleton representations. Code will be made publicly available.

