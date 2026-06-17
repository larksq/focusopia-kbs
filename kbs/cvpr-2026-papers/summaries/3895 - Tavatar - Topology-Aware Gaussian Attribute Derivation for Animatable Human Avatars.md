---
doc_type: short
full_text: sources/3895 - Tavatar - Topology-Aware Gaussian Attribute Derivation for Animatable Human Avatars.md
---

# 3895. Tavatar: Topology-Aware Gaussian Attribute Derivation for Animatable Human Avatars

**Source type:** CVPR 2026 accepted paper
**Paper title:** Tavatar: Topology-Aware Gaussian Attribute Derivation for Animatable Human Avatars
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Tavatar_Topology-Aware_Gaussian_Attribute_Derivation_for_Animatable_Human_Avatars_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Tavatar_Topology-Aware_Gaussian_Attribute_Derivation_for_Animatable_Human_Avatars_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing high-fidelity, animatable human avatars from monocular videos remains a critical
challenge. Existing 3DGS-based human animation methods constrain Gaussian parameters but exclude
scale, which we argue is crucial for adapting human poses to challenging out-of-distribution poses.
To achieve robust animation under unseen poses, we propose Tavatar, which derives key parameters
such as scale, rotation, and other geometric attributes directly from the local mesh geometry,
instead of learning them through unconstrained optimization. This paradigm shift enforces
topological consistency by design, as each Gaussian is analytically anchored to the local mesh
geometry, inheriting its spatial structure and deformation behavior. Specifically, we bind Gaussians
to mesh faces and vertices, deriving their scales and orientations from triangle properties and
local edge lengths to ensure coherent surface coverage. To ensure the stability of this analytical
mapping, we introduce a crucial equilateral regularization term that preserves mesh integrity.
Extensive experiments demonstrate that Tavatar achieves superior animation robustness on challenging
out-of-distribution poses, reducing normal error by 13.8% on X-Avatar and 17.9% on PeopleSnapshot
against the best baseline, while maintaining competitive rendering quality.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-human-avatars|3D Human Avatars]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/human-avatars|Human Avatars]]

## Source note

- [[sources/3895 - Tavatar - Topology-Aware Gaussian Attribute Derivation for Animatable Human Avatars]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Hailin, Yang, Yifan, Shu, Jiazhi, Huang, Zixiong, Chen, Qi, Du, Qing, Tan, Mingkui

