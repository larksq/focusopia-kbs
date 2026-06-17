---
doc_type: short
full_text: sources/3825 - PanoVGGT - Feed-Forward 3D Reconstruction from Panoramic Imagery.md
---

# 3825. PanoVGGT: Feed-Forward 3D Reconstruction from Panoramic Imagery

**Source type:** CVPR 2026 accepted paper
**Paper title:** PanoVGGT: Feed-Forward 3D Reconstruction from Panoramic Imagery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_PanoVGGT_Feed-Forward_3D_Reconstruction_from_Panoramic_Imagery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_PanoVGGT_Feed-Forward_3D_Reconstruction_from_Panoramic_Imagery_CVPR_2026_paper.pdf

## Abstract-backed summary

Panoramic imagery offers a full 360^\circ field of view and is increasingly common in consumer
devices. However, it introduces non-pinhole distortions that challenge joint pose estimation and 3D
reconstruction. Existing feed-forward models, built for perspective cameras, generalize poorly to
this setting. We propose PanoVGGT, a permutation-equivariant Transformer framework that jointly
predicts camera poses, depth maps, and 3D point clouds from one or multiple panoramas in a single
forward pass. The model incorporates spherical-aware positional embeddings and a panorama-specific
three-axis SO(3) rotation augmentation, enabling effective geometric reasoning in the spherical
domain. To resolve inherent global-frame ambiguity, we further introduce a stochastic anchoring
strategy during training. In addition, we contribute PanoCity, a large-scale outdoor panoramic
dataset with dense depth and 6-DoF pose annotations. Extensive experiments on PanoCity and standard
benchmarks demonstrate that PanoVGGT achieves competitive accuracy, strong robustness, and improved
cross-domain generalization. Code and dataset will be released.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/pose-free-3d-reconstruction|Pose-Free 3D Reconstruction]]

## Source note

- [[sources/3825 - PanoVGGT - Feed-Forward 3D Reconstruction from Panoramic Imagery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Yijing, Chao, Mengjun, Wang, Luo, Zhao, Tianyang, Dai, Haizhao, Zhang, Yingliang, Yu, Jingyi, Shi, Yujiao

