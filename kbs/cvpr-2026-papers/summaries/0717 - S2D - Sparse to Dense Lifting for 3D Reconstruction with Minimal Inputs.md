---
doc_type: short
full_text: sources/0717 - S2D - Sparse to Dense Lifting for 3D Reconstruction with Minimal Inputs.md
---

# 0717. S2D: Sparse to Dense Lifting for 3D Reconstruction with Minimal Inputs

**Source type:** CVPR 2026 accepted paper
**Paper title:** S2D: Sparse to Dense Lifting for 3D Reconstruction with Minimal Inputs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_S2D_Sparse_to_Dense_Lifting_for_3D_Reconstruction_with_Minimal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_S2D_Sparse_to_Dense_Lifting_for_3D_Reconstruction_with_Minimal_CVPR_2026_paper.pdf

## Abstract-backed summary

Explicit 3D representations have already become an essential medium for 3D simulation and
understanding. However, the most commonly used point cloud and 3D Gaussian Splatting (3DGS) each
suffer from non-photorealistic rendering and significant degradation under sparse inputs. In this
paper, we introduce Sparse to Dense lifting (S2D), a novel pipeline that bridges the two
representations and achieves high-quality 3DGS reconstruction with minimal inputs. Specifically, the
S2D lifting is two-fold. We first present an efficient one-step diffusion model that lifts sparse
point cloud for high-fidelity image artifact fixing. Meanwhile, to reconstruct 3D consistent scenes,
we also design a corresponding reconstruction strategy with random sample drop and weighted gradient
for robust model fitting from sparse input views to dense novel views. Extensive experiments show
that S2D achieves the best consistency in generating novel view guidance and first-tier sparse view
reconstruction quality under different input sparsity. By reconstructing stable scenes with the
least possible captures among existing methods, S2D enables minimal input requirements for 3DGS
applications.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]

## Source note

- [[sources/0717 - S2D - Sparse to Dense Lifting for 3D Reconstruction with Minimal Inputs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ji, Yuzhou, Tian, Qijian, Zhu, He, Jiang, Xiaoqi, Cao, Guangzhi, Ma, Lizhuang, Xie, Yuan, Tan, Xin

