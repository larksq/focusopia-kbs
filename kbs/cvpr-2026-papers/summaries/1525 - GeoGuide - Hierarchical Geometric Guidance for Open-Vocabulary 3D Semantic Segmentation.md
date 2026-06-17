---
doc_type: short
full_text: sources/1525 - GeoGuide - Hierarchical Geometric Guidance for Open-Vocabulary 3D Semantic Segmentation.md
---

# 1525. GeoGuide: Hierarchical Geometric Guidance for Open-Vocabulary 3D Semantic Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoGuide: Hierarchical Geometric Guidance for Open-Vocabulary 3D Semantic Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tao_GeoGuide_Hierarchical_Geometric_Guidance_for_Open-Vocabulary_3D_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tao_GeoGuide_Hierarchical_Geometric_Guidance_for_Open-Vocabulary_3D_Semantic_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary 3D semantic segmentation aims to segment arbitrary categories beyond the training
set. Existing methods predominantly rely on distilling knowledge from 2D open-vocabulary models.
However, aligning 3D features to the 2D representation space restricts intrinsic 3D geometric
learning and inherits errors from 2D predictions. To address these limitations, we propose GeoGuide,
a novel framework that leverages pretrained 3D models to integrate hierarchical geometry-semantic
consistency for open-vocabulary 3D segmentation. Specifically, we introduce an Uncertainty-based
Superpoint Distillation module to fuse geometric and semantic features for estimating per-point
uncertainty, adaptively weighting 2D features within superpoints to suppress noise while preserving
discriminative information to enhance local semantic consistency. Furthermore, our Instance-level
Mask Reconstruction module leverages geometric priors to enforce semantic consistency within
instances by reconstructing complete instance masks. Additionally, our Inter-Instance Relation
Consistency module aligns geometric and semantic similarity matrices to calibrate cross-instance
consistency for same-category objects, mitigating viewpoint-induced semantic drift. Extensive
experiments on ScanNet v2, Matterport3D, and nuScenes demonstrate the superior performance of
GeoGuide.

## Key concepts

- [[concepts/3d-scene-segmentation|3D Scene Segmentation]]
- [[concepts/3d-semantic-segmentation|3D Semantic Segmentation]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/1525 - GeoGuide - Hierarchical Geometric Guidance for Open-Vocabulary 3D Semantic Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tao, Xujing, Wang, Chuxin, Ai, Yubo, Cheng, Zhixin, Li, Zhuoyuan, Liu, Liangsheng, Chen, Yujia, Li, Xinjun, Li, Qiao, Yang, Wenfei, Zhang, Tianzhu

