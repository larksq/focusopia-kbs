---
doc_type: short
full_text: sources/2095 - Edges Compete for Trust - Group Relative Edge Optimization for Building Reconstruction from Point Clouds.md
---

# 2095. Edges Compete for Trust: Group Relative Edge Optimization for Building Reconstruction from Point Clouds

**Source type:** CVPR 2026 accepted paper
**Paper title:** Edges Compete for Trust: Group Relative Edge Optimization for Building Reconstruction from Point Clouds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Edges_Compete_for_Trust_Group_Relative_Edge_Optimization_for_Building_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Edges_Compete_for_Trust_Group_Relative_Edge_Optimization_for_Building_CVPR_2026_paper.pdf

## Abstract-backed summary

Building reconstruction aims to extract compact wireframes from point clouds. Recent edge-based
methods achieve impressive results but suffer from sparse supervision from one-to-one matching,
which leaves most edge proposals under-optimized. In this paper, we present Group Relative Edge
Optimization (GREO), the first attempt to incentivize dense supervision across edges proposals
through reinforcement learning-style optimization in wireframe reconstruction. Specifically, GREO
computes edge-level rewards based on geometric alignment quality and transforms them into target
confidence distributions via group-wise normalization. In addition, we incorporate entropy
regularization to maintain distributional stability and prevent confidence collapse. This joint
optimization enables dense and discriminative supervision across all edge proposals through
cross-entropy minimization. Experiments on the large-scale Building3D dataset demonstrate that our
powerful and versatile GREO integrates seamlessly into existing edge-based methods as a
plug-and-play training strategy, achieving state-of-the-art performance on both the Entry-level and
Tallinn benchmarks while adding no inference overhead.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2095 - Edges Compete for Trust - Group Relative Edge Optimization for Building Reconstruction from Point Clouds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yujun, Wang, Ruisheng, Ao, Xiang, Shen, Haoyuan, Wang, Kuihao, Zhou, Kun, Li, Qingquan

