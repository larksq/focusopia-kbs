---
doc_type: short
full_text: sources/0011 - Catalyst4D - High-Fidelity 3D-to-4D Scene Editing via Dynamic Propagation.md
---

# 0011. Catalyst4D: High-Fidelity 3D-to-4D Scene Editing via Dynamic Propagation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Catalyst4D: High-Fidelity 3D-to-4D Scene Editing via Dynamic Propagation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Catalyst4D_High-Fidelity_3D-to-4D_Scene_Editing_via_Dynamic_Propagation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Catalyst4D_High-Fidelity_3D-to-4D_Scene_Editing_via_Dynamic_Propagation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in 3D scene editing using NeRF and 3DGS enable high-quality static scene editing. In
contrast, dynamic scene editing remains challenging, as methods that directly extend 2D diffusion
models to 4D often produce motion artifacts, temporal flickering, and inconsistent style
propagation. We introduce Catalyst4D, a framework that transfers high-quality 3D edits to dynamic 4D
Gaussian scenes while maintaining spatial and temporal coherence. At its core, Anchor-based Motion
Guidance (AMG) builds a set of structurally stable and spatially representative anchors from both
original and edited Gaussians. These anchors serve as robust region-level references, and their
correspondences are established via optimal transport to enable consistent deformation propagation
without cross-region interference or motion drift. Complementarily, Color Uncertainty-guided
Appearance Refinement (CUAR) preserves temporal appearance consistency by estimating per-Gaussian
color uncertainty and selectively refining regions prone to occlusion-induced artifacts. Extensive
experiments demonstrate that Catalyst4D achieves temporally stable, high-fidelity dynamic scene
editing and outperforms existing methods in both visual quality and motion coherence.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]

## Source note

- [[sources/0011 - Catalyst4D - High-Fidelity 3D-to-4D Scene Editing via Dynamic Propagation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Shifeng, Li, Yihui, Liao, Jun, Yang, Hongyu, Huang, Di

