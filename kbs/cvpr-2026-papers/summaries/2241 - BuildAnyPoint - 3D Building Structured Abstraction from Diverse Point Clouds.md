---
doc_type: short
full_text: sources/2241 - BuildAnyPoint - 3D Building Structured Abstraction from Diverse Point Clouds.md
---

# 2241. BuildAnyPoint: 3D Building Structured Abstraction from Diverse Point Clouds

**Source type:** CVPR 2026 accepted paper
**Paper title:** BuildAnyPoint: 3D Building Structured Abstraction from Diverse Point Clouds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hua_BuildAnyPoint_3D_Building_Structured_Abstraction_from_Diverse_Point_Clouds_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hua_BuildAnyPoint_3D_Building_Structured_Abstraction_from_Diverse_Point_Clouds_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce BuildAnyPoint, a novel generative framework for structured 3D building reconstruction
from point clouds with diverse distributions, such as those captured by airborne LiDAR and
Structure-from-Motion.To recover artist-created building abstraction in this highly underconstrained
setting, we capitalize on the role of explicit 3D generative priors in autoregressive mesh
generation.Specifically, we design a Loosely Cascaded Diffusion Transformer (Loca-DiT) that
initially recovers the underlying distribution from noisy or sparse points, followed by
autoregressively encapsulating them into compact meshes.We first formulate distribution recovery as
a conditional generation task by training latent diffusion models conditioned on input point clouds,
and then tailor a decoder-only transformer for conditional autoregressive mesh generation based on
the recovered point clouds.Our method delivers substantial qualitative and quantitative improvements
over prior building abstraction methods. Furthermore, the effectiveness of our approach is evidenced
by the strong performance of its recovered point clouds on building point cloud completion
benchmarks, which exhibit improved surface accuracy and distribution uniformity.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/point-cloud-completion|Point Cloud Completion]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2241 - BuildAnyPoint - 3D Building Structured Abstraction from Diverse Point Clouds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hua, Tongyan, Gong, Haoran, Liu, Yuan, Wang, Di, Chen, Ying-Cong, Zhao, Wufan

