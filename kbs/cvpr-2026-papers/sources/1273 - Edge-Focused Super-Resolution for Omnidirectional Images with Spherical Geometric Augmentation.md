---
doc_type: source
venue: CVPR 2026
paper_index: 1273
---

# 1273. Edge-Focused Super-Resolution for Omnidirectional Images with Spherical Geometric Augmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Edge-Focused_Super-Resolution_for_Omnidirectional_Images_with_Spherical_Geometric_Augmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Edge-Focused_Super-Resolution_for_Omnidirectional_Images_with_Spherical_Geometric_Augmentation_CVPR_2026_paper.pdf
- Authors: Wang, Shaolin, Li, Yuying, Zhong, Lei, Li, Shigang, Li, Jianfeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/1273 - Edge-Focused Super-Resolution for Omnidirectional Images with Spherical Geometric Augmentation]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Abstract

Omnidirectional image super-resolution (ODISR) remains challenging due to extreme magnification
factors (e.g., 8x, 16x) and projection-specific distortions, which degrade edge integrity and limit
model performance. This paper proposes an edge-focused framework combined with spherical geometric
augmentation to address these issues. Our approach includes an Edge Focused Block (EFB) that
integrates spatial-channel attention via Edge Enhanced and Refined Blocks, strengthening edge
feature capture and optimization. We also design an Edge-Aware Multi-Scale (EAM) pipeline,
leveraging shallow convolutions for initial feature extraction, local modules for deep mining, and a
Global Integration Block for multi-scale aggregation, ensuring coherent edge reconstruction in
distorted regions. To mitigate data scarcity, we introduce a rotation-translation augmentation
strategy based on spherical projections, expanding datasets while preserving scene continuity.
Extensive experiments show our method outperforms state-of-the-art approaches on public datasets.

