---
doc_type: short
full_text: sources/0025 - REArtGS++ - Generalizable Articulation Reconstruction with Temporal Geometry Constraint via Planar Gaussian Splatting.md
---

# 0025. REArtGS++: Generalizable Articulation Reconstruction with Temporal Geometry Constraint via Planar Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** REArtGS++: Generalizable Articulation Reconstruction with Temporal Geometry Constraint via Planar Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_REArtGS_Generalizable_Articulation_Reconstruction_with_Temporal_Geometry_Constraint_via_Planar_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_REArtGS_Generalizable_Articulation_Reconstruction_with_Temporal_Geometry_Constraint_via_Planar_CVPR_2026_paper.pdf

## Abstract-backed summary

Articulated objects are pervasive in daily environments, such as drawers and refrigerators. Towards
their part-level surface reconstruction and joint parameter estimation, REArtGS [??] introduces a
category-agnostic approach using multi-view RGB images at two different states. However, we observe
that REArtGS still struggles with screw-joint or multi-part objects and lacks geometric constraints
for unseen states. In this paper, we propose REArtGS++, a novel method towards generalizable
articulated object reconstruction with temporal geometry constraint and planar Gaussian splatting.
We first model a decoupled screw motion for each joint without type prior, and jointly optimize
part-aware Gaussians with joint parameters through part motion blending. To introduce
time-continuous geometric constraint for articulated modeling, we encourage Gaussians to be planar
and propose a temporally consistent regularization between planar normal and depth through Taylor
first-order expansion. Extensive experiments on both synthetic and real-world articulated objects
demonstrate our superiority in generalizable part-level surface reconstruction and joint parameter
estimation, compared to existing approaches. Project Site:
https://sites.google.com/view/reartgs2/home https://sites.google.com/view/reartgs2/home.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/articulated-object-reconstruction|Articulated Object Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/0025 - REArtGS++ - Generalizable Articulation Reconstruction with Temporal Geometry Constraint via Planar Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Di, Liu, Liu, Huang, Anran, Liu, Yuyan, Yu, Qiaojun, Liu, Shaofan, Song, Liangtu, Lu, Cewu

