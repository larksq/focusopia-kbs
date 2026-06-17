---
doc_type: source
venue: CVPR 2026
paper_index: 2961
---

# 2961. CraftMesh: High-Fidelity Generative Mesh Manipulation via Poisson Seamless Fusion

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_CraftMesh_High-Fidelity_Generative_Mesh_Manipulation_via_Poisson_Seamless_Fusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_CraftMesh_High-Fidelity_Generative_Mesh_Manipulation_via_Poisson_Seamless_Fusion_CVPR_2026_paper.pdf
- Authors: Hu, James Jincheng, Wu, Yuxiao, Cai, Youcheng, Liu, Ligang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2961 - CraftMesh - High-Fidelity Generative Mesh Manipulation via Poisson Seamless Fusion]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Controllable, high-fidelity mesh editing remains a significant challenge in the domain of 3D content
creation. Existing generative methods often struggle with complex geometries and fail to preserve
fine-scale details. We propose CraftMesh, a novel framework for high-fidelity generative mesh
manipulation based on Poisson Seamless Fusion. We decompose mesh editing into a pipeline that
leverages the strengths of 2D image editing and 3D generation models: we first edit a 2D reference
image, then generate a 3D mesh corresponding to the edited region, and fuse it seamlessly into the
original mesh through a Geometry and Texture Fusion method. We introduce two core techniques:
Poisson Geometric Fusion, which utilizes a hybrid SDF/Mesh representation with normal blending to
achieve harmonious geometric integration, and Poisson Texture Harmonization for visually consistent
texture blending. We demonstrate state-of-the-art structural consistency, geometric fidelity, and
texture quality in challenging editing scenarios.

