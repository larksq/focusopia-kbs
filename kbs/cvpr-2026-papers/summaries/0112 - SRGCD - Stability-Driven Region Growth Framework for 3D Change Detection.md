---
doc_type: short
full_text: sources/0112 - SRGCD - Stability-Driven Region Growth Framework for 3D Change Detection.md
---

# 0112. SRGCD: Stability-Driven Region Growth Framework for 3D Change Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** SRGCD: Stability-Driven Region Growth Framework for 3D Change Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_SRGCD_Stability-Driven_Region_Growth_Framework_for_3D_Change_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_SRGCD_Stability-Driven_Region_Growth_Framework_for_3D_Change_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

With the growing accessibility of large-scale 3D point clouds from LiDAR and photogrammetric
techniques, 3D change detection (3DCD) has become essential for understanding dynamic scenes.
Existing methods typically formulate this as segmentation, treating each point independently for
binary classification. This leads to isolated misclassified noise points inside regions. Meanwhile,
feature similarity at boundaries causes boundary ambiguity. The more severe class imbalance inherent
to change detection further exacerbates this issue. To address these challenges, we propose SRGCD, a
Stability-Driven Region Growth Framework that redefines 3DCD as region growing rather than
segmentation. Our key insight is that progressively expanding from highly confident seeds avoids
pitfalls of point-wise classification while elegantly alleviating class imbalance. Specifically, we
first apply strict constraints through Mutual Geometric Consistency Prior to identify minimal highly
reliable unchanged seeds. From these seeds, Stability-Guided Controlled Attention modules
progressively propagate stability from stable regions to neighboring uncertain points, enabling
unchanged regions to grow layer-by-layer from interior cores toward boundaries. This coarse-to-fine
growing process naturally forms coherent regions, avoiding isolated noise while achieving compact,
well-defined boundaries through progressive expansion. Extensive experiments on the synthetic
dataset Urb3DCD and the real-world dataset HKCD demonstrate that SRGCD achieves state-of-the-art
performance, significantly improving interior completeness and boundary compactness over existing
methods.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/0112 - SRGCD - Stability-Driven Region Growth Framework for 3D Change Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Yue, Peng, Tao, Yuan, Yongzhe, Feng, Kaiyuan, Li, Hao, Gong, Maoguo, Miao, Qiguang, Ma, Wenping

