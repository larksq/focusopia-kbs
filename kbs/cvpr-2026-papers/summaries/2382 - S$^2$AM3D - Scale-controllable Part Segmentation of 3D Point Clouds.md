---
doc_type: short
full_text: sources/2382 - S$^2$AM3D - Scale-controllable Part Segmentation of 3D Point Clouds.md
---

# 2382. S$^2$AM3D: Scale-controllable Part Segmentation of 3D Point Clouds

**Source type:** CVPR 2026 accepted paper
**Paper title:** S$^2$AM3D: Scale-controllable Part Segmentation of 3D Point Clouds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Su_S2AM3D_Scale-controllable_Part_Segmentation_of_3D_Point_Clouds_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Su_S2AM3D_Scale-controllable_Part_Segmentation_of_3D_Point_Clouds_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-point-cloud-segmentation|3D Point Cloud Segmentation]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Source note

- [[sources/2382 - S$^2$AM3D - Scale-controllable Part Segmentation of 3D Point Clouds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Su, Han, Huang, Tianyu, Wan, Zichen, Wu, Xiaohe, Zuo, Wangmeng

