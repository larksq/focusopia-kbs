---
doc_type: source
venue: CVPR 2026
paper_index: 2382
---

# 2382. S$^2$AM3D: Scale-controllable Part Segmentation of 3D Point Clouds

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Su_S2AM3D_Scale-controllable_Part_Segmentation_of_3D_Point_Clouds_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Su_S2AM3D_Scale-controllable_Part_Segmentation_of_3D_Point_Clouds_CVPR_2026_paper.pdf
- Authors: Su, Han, Huang, Tianyu, Wan, Zichen, Wu, Xiaohe, Zuo, Wangmeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2382 - S$^2$AM3D - Scale-controllable Part Segmentation of 3D Point Clouds]]

## Concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-point-cloud-segmentation|3D Point Cloud Segmentation]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Abstract

Part-level point cloud segmentation has recently attracted significant attention in 3D computer
vision.Nevertheless, existing research is constrained by two major challenges: native 3D models lack
generalization due to data scarcity, while introducing 2D pre-trained knowledge often leads to
inconsistent segmentation results across different views.To address these challenges, we propose
S^2AM3D, which incorporates 2D segmentation priors with 3D consistent supervision. We design a
point-consistent part encoder that aggregates multi-view 2D features through native 3D contrastive
learning, producing globally consistent point features. A scale-aware prompt decoder is then
proposed to enable real-time adjustment of segmentation granularity via continuous scale signals.
Simultaneously, we introduce a large-scale, high-quality part-level point cloud dataset with more
than 100k samples, providing ample supervision signals for model training.Extensive experiments
demonstrate that S^2AM3D achieves leading performance across multiple evaluation settings,
exhibiting exceptional robustness and controllability when handling complex structures and parts
with significant size variations.

