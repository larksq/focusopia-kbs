---
doc_type: source
venue: CVPR 2026
paper_index: 1549
---

# 1549. TagSplat: Topology-Aware Gaussian Splatting for Dynamic Mesh Modeling and Tracking

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_TagSplat_Topology-Aware_Gaussian_Splatting_for_Dynamic_Mesh_Modeling_and_Tracking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_TagSplat_Topology-Aware_Gaussian_Splatting_for_Dynamic_Mesh_Modeling_and_Tracking_CVPR_2026_paper.pdf
- Authors: Guo, Hanzhi, Weng, Dongdong, Su, Mo, Chen, Yixiao, Dongye, Xiaonuo, Xu, Chenyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/1549 - TagSplat - Topology-Aware Gaussian Splatting for Dynamic Mesh Modeling and Tracking]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Abstract

Topology-consistent dynamic model sequences are essential for applications such as animation and
model editing. However, existing 4D reconstruction methods face challenges in generating
high-quality topology-consistent meshes. To address this, we propose a topology-aware dynamic
reconstruction framework based on Gaussian Splatting. We introduce a Gaussian topological structure
that explicitly encodes spatial connectivity. This structure enables topology-aware densification
and pruning, preserving the manifold consistency of the Gaussian representation. Temporal
regularization terms further ensure topological coherence over time, while differentiable mesh
rasterization improves mesh quality. Experimental results demonstrate that our method reconstructs
topology-consistent mesh sequences with significantly higher accuracy than existing approaches.
Moreover, the resulting meshes enable precise 3D keypoint tracking.

