---
doc_type: short
full_text: sources/2240 - Generalizable Sparse-View 3D Reconstruction from Unconstrained Images.md
---

# 2240. Generalizable Sparse-View 3D Reconstruction from Unconstrained Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generalizable Sparse-View 3D Reconstruction from Unconstrained Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gupta_Generalizable_Sparse-View_3D_Reconstruction_from_Unconstrained_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gupta_Generalizable_Sparse-View_3D_Reconstruction_from_Unconstrained_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing 3D scenes from sparse, unposed images remains challenging under real-world conditions
with varying illumination and transient occlusions. Existing methods rely on scene-specific
optimization with appearance embeddings or dynamic masks, requiring extensive per-scene training and
failing under sparse views. Moreover, evaluations on limited scenes raise questions about
generalization. We present GenWildSplat, a feed-forward framework for sparse-view outdoor
reconstruction that requires no per-scene optimization. Given unposed internet images, GenWildSplat
predicts depth, camera parameters, and 3D Gaussians in a canonical space using learned geometric
priors. An appearance adapter modulates appearance for target lighting conditions, while semantic
segmentation handles transient objects. Through curriculum learning on synthetic and real data,
GenWildSplat generalizes across diverse illumination and occlusion patterns. Evaluations on
PhotoTourism and a new 20-scene MegaScenes benchmark demonstrate state-of-the-art feed-forward
reconstruction quality, achieving real-time inference without test-time optimization.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]

## Source note

- [[sources/2240 - Generalizable Sparse-View 3D Reconstruction from Unconstrained Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gupta, Vinayak, Lin, Chih-Hao, Wang, Shenlong, Bhattad, Anand, Huang, Jia-Bin

