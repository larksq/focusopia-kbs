---
doc_type: short
full_text: sources/2706 - PhysHO - Physics-Based Dynamic 3D Gaussian Human and Object from Monocular Video.md
---

# 2706. PhysHO: Physics-Based Dynamic 3D Gaussian Human and Object from Monocular Video

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhysHO: Physics-Based Dynamic 3D Gaussian Human and Object from Monocular Video
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_PhysHO_Physics-Based_Dynamic_3D_Gaussian_Human_and_Object_from_Monocular_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_PhysHO_Physics-Based_Dynamic_3D_Gaussian_Human_and_Object_from_Monocular_CVPR_2026_paper.pdf

## Abstract-backed summary

Physically plausible reconstruction of human-object dynamics from a single video remains
under-explored in physics-based methods. Most prior approaches omit human-generated internal
actuation by assuming motion driven solely by gravity and simple contacts. They also rely on
idealized constitutive laws that underfit heterogeneous and anisotropic materials. We introduce
PhysHO, which tightly couples SMPL-driven Linear Blend Skinning (LBS) with a Material Point Method
(MPM) simulator to address these gaps. Our key insight is to use LBS as an interpretable actuation
prior and MPM to propagate those forces through contact under physical constraints. Concretely, we
derive targeted actuation with a PD controller guided by LBS trajectories and gate it per particle
via a learnable LBS-impact factor so that only particles inside the SMPL volume are directly
actuated. We model real materials with residual neural constitutive laws layered on expert
elastic-plastic models and conditioned on per particle to capture heterogeneity and anisotropy. We
stabilize monocular learning with structure-preserving 3D flow supervision and a progressive and
loss-balanced training schedule. Our PhysHO reconstructs observed dynamics with high fidelity, and
predicts future motion and simulates outcomes under novel human actions. Experimental results
demonstrate robust human-driven interactions beyond gravity-only scenes.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/2706 - PhysHO - Physics-Based Dynamic 3D Gaussian Human and Object from Monocular Video]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Suyi, Lee, Gim Hee

