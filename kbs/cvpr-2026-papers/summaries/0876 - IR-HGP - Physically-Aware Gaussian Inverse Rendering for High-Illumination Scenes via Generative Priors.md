---
doc_type: short
full_text: sources/0876 - IR-HGP - Physically-Aware Gaussian Inverse Rendering for High-Illumination Scenes via Generative Priors.md
---

# 0876. IR-HGP: Physically-Aware Gaussian Inverse Rendering for High-Illumination Scenes via Generative Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** IR-HGP: Physically-Aware Gaussian Inverse Rendering for High-Illumination Scenes via Generative Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_IR-HGP_Physically-Aware_Gaussian_Inverse_Rendering_for_High-Illumination_Scenes_via_Generative_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_IR-HGP_Physically-Aware_Gaussian_Inverse_Rendering_for_High-Illumination_Scenes_via_Generative_CVPR_2026_paper.pdf

## Abstract-backed summary

Applying 3D Gaussian Splatting to inverse rendering, especially for relightable assets under
high-illuminance conditions, remains challenging. Strong specular highlights and complex reflections
complicate material-light disentanglement, often baking in shadows and losing specular detail. To
address this, we introduce IR-HGP, a framework that achieves robust disentanglement using three
synergistic modules: First, a Hybrid Visibility Decomposition module ensures physical visibility
consistency. Second, a Generative Illumination Field Prior module infers detailed and high-dynamic
range environmental lighting. Finally, a Physics-Aware Radiance Correction module stabilizes
optimization and mitigates illumination artifacts. Our framework achieves SOTA material recovery and
relighting performance, outperforming existing methods under challenging illumination conditions. It
reconstructs the view-dependent "shiny" appearance of reflective surfaces in real time, surpassing
the limits of prior 3DGS-based inverse rendering methods.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0876 - IR-HGP - Physically-Aware Gaussian Inverse Rendering for High-Illumination Scenes via Generative Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Qingan, Li, Wensheng, Gao, Chengying

