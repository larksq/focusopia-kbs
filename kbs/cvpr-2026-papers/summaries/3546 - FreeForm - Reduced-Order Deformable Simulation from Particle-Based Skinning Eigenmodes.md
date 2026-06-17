---
doc_type: short
full_text: sources/3546 - FreeForm - Reduced-Order Deformable Simulation from Particle-Based Skinning Eigenmodes.md
---

# 3546. FreeForm: Reduced-Order Deformable Simulation from Particle-Based Skinning Eigenmodes

**Source type:** CVPR 2026 accepted paper
**Paper title:** FreeForm: Reduced-Order Deformable Simulation from Particle-Based Skinning Eigenmodes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_FreeForm_Reduced-Order_Deformable_Simulation_from_Particle-Based_Skinning_Eigenmodes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiang_FreeForm_Reduced-Order_Deformable_Simulation_from_Particle-Based_Skinning_Eigenmodes_CVPR_2026_paper.pdf

## Abstract-backed summary

We present a novel formulation for mesh-free, reduced-order simulation of deformable hyperelastic
objects. Existing work in reduced-order elastodynamic simulation represents the input geometry by
either meshes, which can be difficult to obtain due to challenges in scanning and triangulating
complex shapes, or by neural fields that require per-shape optimization. We propose to adopt a
Reproducing Kernel Particle Method (RKPM) representation, which enables the construction of
reduced-order skinning weights by solving a generalized eigensystem on the Hessian matrix of the
elastic energy. We demonstrate that this formulation not only leads to a 40x training speedup
compared with the per-shape optimization of neural fields, but also achieves lower simulation error
when evaluated against the converged results of finite element method. We show our simulation
results on a wide variety of objects in different representations including meshes and Gaussian
splats, as well as the application of our method in the downstream task of robot simulation.

## Key concepts

- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3546 - FreeForm - Reduced-Order Deformable Simulation from Particle-Based Skinning Eigenmodes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiang, Donglai, Modi, Vismay, Dagli, Rishit, Trusty, Ty, Daviet, Gilles, Chen, Anka He, Sharp, Nicholas, Levin, David I.W.

