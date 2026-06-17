---
doc_type: short
full_text: sources/4058 - PointTPA - Dynamic Network Parameter Adaptation for 3D Scene Understanding.md
---

# 4058. PointTPA: Dynamic Network Parameter Adaptation for 3D Scene Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** PointTPA: Dynamic Network Parameter Adaptation for 3D Scene Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_PointTPA_Dynamic_Network_Parameter_Adaptation_for_3D_Scene_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_PointTPA_Dynamic_Network_Parameter_Adaptation_for_3D_Scene_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Scene-level point cloud understanding remains challenging due to diverse geometries, imbalanced
category distributions, and highly varied spatial layouts. Existing methods improve object-level
performance but rely on static network parameters during inference, limiting their adaptability to
dynamic scene data. We propose PointTPA, a Test-time Parameter Adaptation framework that generates
input-aware network parameters for scene-level point clouds. PointTPA adopts a Serialization-based
Neighborhood Grouping (SNG) to form locally coherent patches and a Dynamic Parameter Projector (DPP)
to produce patch-wise adaptive weights, enabling the backbone to adjust its behavior according to
scene-specific variations while maintaining a low parameter overhead. Integrated into the PTv3
structure, PointTPA demonstrates strong parameter efficiency by introducing two lightweight modules
of less than 2% of the backbone's parameters. Despite this minimal parameter overhead, PointTPA
achieves 78.4% mIoU on ScanNet validation, surpassing existing parameter-efficient fine-tuning
(PEFT) methods across multiple benchmarks, highlighting the efficacy of our test-time dynamic
network parameter adaptation mechanism in enhancing 3D scene understanding. The code is available at
https://github.com/H-EmbodVis/PointTPA.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/4058 - PointTPA - Dynamic Network Parameter Adaptation for 3D Scene Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Siyuan, Zheng, Chaoqun, Zhou, Xin, Feng, Tianrui, Liang, Dingkang, Bai, Xiang

