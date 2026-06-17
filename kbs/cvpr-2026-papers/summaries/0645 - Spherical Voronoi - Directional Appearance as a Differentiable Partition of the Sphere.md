---
doc_type: short
full_text: sources/0645 - Spherical Voronoi - Directional Appearance as a Differentiable Partition of the Sphere.md
---

# 0645. Spherical Voronoi: Directional Appearance as a Differentiable Partition of the Sphere

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spherical Voronoi: Directional Appearance as a Differentiable Partition of the Sphere
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Di_Sario_Spherical_Voronoi_Directional_Appearance_as_a_Differentiable_Partition_of_the_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Di_Sario_Spherical_Voronoi_Directional_Appearance_as_a_Differentiable_Partition_of_the_CVPR_2026_paper.pdf

## Abstract-backed summary

Radiance field methods (e.g. 3D Gaussian Splatting) have emerged as a powerful paradigm for novel
view synthesis, yet their appearance modeling often relies on Spherical Harmonics (SH), which impose
fundamental limitations. SH struggle with high-frequency signals, exhibit Gibbs ringing artifacts,
and fail to capture specular reflections---a key component of realistic rendering. Although
alternatives like spherical Gaussians offer improvements, they add significant optimization
complexity. We propose Spherical Voronoi (SV) as a unified framework for appearance representation
in 3D Gaussian Splatting. SV partitions the directional domain into learnable regions with smooth
boundaries, providing an intuitive and stable parameterization for view-dependent effects. For
diffuse appearance, SV achieves competitive results while keeping optimization simpler than existing
alternatives. For reflections---where SH fail---we leverage SV as learnable reflection probes,
taking reflected directions as input following principles from classical graphics. This formulation
attains state-of-the-art results on synthetic and real-world datasets, demonstrating that SV offers
a principled, efficient, and general solution for appearance modeling in explicit 3D
representations.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0645 - Spherical Voronoi - Directional Appearance as a Differentiable Partition of the Sphere]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Di Sario, Francesco, Rebain, Daniel, Verbin, Dor, Grangetto, Marco, Tagliasacchi, Andrea

