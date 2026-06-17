---
doc_type: short
full_text: sources/2462 - GaussianFluent - Gaussian Simulation for Dynamic Scenes with Mixed Materials.md
---

# 2462. GaussianFluent: Gaussian Simulation for Dynamic Scenes with Mixed Materials

**Source type:** CVPR 2026 accepted paper
**Paper title:** GaussianFluent: Gaussian Simulation for Dynamic Scenes with Mixed Materials
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_GaussianFluent_Gaussian_Simulation_for_Dynamic_Scenes_with_Mixed_Materials_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_GaussianFluent_Gaussian_Simulation_for_Dynamic_Scenes_with_Mixed_Materials_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has emerged as a prominent 3D representation for high-fidelity and
real-time rendering. Prior work has coupled physics simulation with Gaussians, but predominantly
targets soft, deformable materials, leaving brittle fracture largely unresolved. This stems from two
key obstacles: the lack of volumetric interiors with coherent textures in GS representation, and the
absence of fracture-aware simulation methods for Gaussians. To address these challenges, we
introduce GaussianFluent, a unified framework for realistic simulation and rendering of dynamic
object states. First, it synthesizes photorealistic interiors by densifying internal Gaussians
guided by generative models. Second, it integrates an optimized Continuum Damage Material Point
Method (CD-MPM) to enable brittle fracture simulation at remarkably high speed. Our approach handles
complex scenarios including mixed-material objects and multi-stage fracture propagation, achieving
results infeasible with previous methods. Experiments clearly demonstrate GaussianFluent's
capability for photo-realistic, real-time rendering with structurally consistent interiors,
highlighting its potential for downstream application, such as VR and Robotics.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/2462 - GaussianFluent - Gaussian Simulation for Dynamic Scenes with Mixed Materials]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Bei, Chen, Yixin, Lu, Ruijie, Zeng, Gang, Zha, Hongbin, Pei, Yuru, Huang, Siyuan

