---
doc_type: source
venue: CVPR 2026
paper_index: 3546
---

# 3546. FreeForm: Reduced-Order Deformable Simulation from Particle-Based Skinning Eigenmodes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiang_FreeForm_Reduced-Order_Deformable_Simulation_from_Particle-Based_Skinning_Eigenmodes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiang_FreeForm_Reduced-Order_Deformable_Simulation_from_Particle-Based_Skinning_Eigenmodes_CVPR_2026_paper.pdf
- Authors: Xiang, Donglai, Modi, Vismay, Dagli, Rishit, Trusty, Ty, Daviet, Gilles, Chen, Anka He, Sharp, Nicholas, Levin, David I.W.
- Local PDF: not downloaded

## Linked summary

- [[summaries/3546 - FreeForm - Reduced-Order Deformable Simulation from Particle-Based Skinning Eigenmodes]]

## Concepts

- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/world-models|World Models]]

## Abstract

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

