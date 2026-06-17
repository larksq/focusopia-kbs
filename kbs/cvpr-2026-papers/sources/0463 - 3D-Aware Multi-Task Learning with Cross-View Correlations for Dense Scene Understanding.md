---
doc_type: source
venue: CVPR 2026
paper_index: 463
---

# 0463. 3D-Aware Multi-Task Learning with Cross-View Correlations for Dense Scene Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_3D-Aware_Multi-Task_Learning_with_Cross-View_Correlations_for_Dense_Scene_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_3D-Aware_Multi-Task_Learning_with_Cross-View_Correlations_for_Dense_Scene_Understanding_CVPR_2026_paper.pdf
- Authors: Wang, Xiaoye, Tang, Chen, Yue, Xiangyu, Li, Wei-Hong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0463 - 3D-Aware Multi-Task Learning with Cross-View Correlations for Dense Scene Understanding]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]

## Abstract

This paper addresses the challenge of training a single network to jointly perform multiple dense
prediction tasks, such as segmentation and depth estimation, i.e., multi-task learning (MTL).
Current approaches mainly capture cross-task relations in the 2D image space, often leading to
unstructured features lacking 3D-awareness. We argue that 3D-awareness is vital for modeling
cross-task correlations essential for comprehensive scene understanding. We propose to address this
problem by integrating correlations across views, i.e., cost volume, as geometric consistency in the
MTL network. Specifically, we introduce a lightweight Cross-view Module (CvM), shared across tasks,
to exchange information across views and capture cross-view correlations, which are integrated with
MTL encoder features for multi-task prediction. This module is architecture-agnostic and can be
applied to both single- and multi-view data. Extensive results on NYUv2 and PASCAL-Context
demonstrate that our method effectively injects geometric consistency into existing MTL methods to
improve performance.

