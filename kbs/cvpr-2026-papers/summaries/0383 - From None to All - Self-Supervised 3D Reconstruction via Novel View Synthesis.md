---
doc_type: short
full_text: sources/0383 - From None to All - Self-Supervised 3D Reconstruction via Novel View Synthesis.md
---

# 0383. From None to All: Self-Supervised 3D Reconstruction via Novel View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** From None to All: Self-Supervised 3D Reconstruction via Novel View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_From_None_to_All_Self-Supervised_3D_Reconstruction_via_Novel_View_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_From_None_to_All_Self-Supervised_3D_Reconstruction_via_Novel_View_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we introduce NAS3R, a self-supervised feed-forward framework that jointly learns
explicit 3D geometry and camera parameters with no ground-truth annotations and no pretrained
priors. During training, NAS3R reconstructs 3D Gaussians from uncalibrated and unposed context views
and renders target views using its self-predicted camera parameters, enabling self-supervised
training from 2D photometric supervision. To ensure stable convergence, NAS3R integrates
reconstruction and camera prediction within a shared transformer backbone regulated by masked
attention, and adopts a depth-based Gaussian formulation that facilitates well-conditioned
optimization. The framework is compatible with state-of-the-art supervised 3D reconstruction
architectures and can incorporate pretrained priors or intrinsic information when available.
Extensive experiments show that NAS3R achieves superior results to other self-supervised methods,
establishing a scalable and geometry-aware paradigm for 3D reconstruction from unconstrained data.
Code and models are publicly available at https://ranrhuang.github.io/nas3r/.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/0383 - From None to All - Self-Supervised 3D Reconstruction via Novel View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Ranran, Luo, Weixun, Mao, Ye, Mikolajczyk, Krystian

