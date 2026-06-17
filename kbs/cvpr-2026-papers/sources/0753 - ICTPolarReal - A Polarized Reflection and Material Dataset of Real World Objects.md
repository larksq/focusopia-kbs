---
doc_type: source
venue: CVPR 2026
paper_index: 753
---

# 0753. ICTPolarReal: A Polarized Reflection and Material Dataset of Real World Objects

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_ICTPolarReal_A_Polarized_Reflection_and_Material_Dataset_of_Real_World_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_ICTPolarReal_A_Polarized_Reflection_and_Material_Dataset_of_Real_World_CVPR_2026_paper.pdf
- Authors: Yang, Jing, Dharanikota, Krithika, Jia, Emily, Chen, Haiwei, Zhao, Yajie
- Local PDF: not downloaded

## Linked summary

- [[summaries/0753 - ICTPolarReal - A Polarized Reflection and Material Dataset of Real World Objects]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]

## Abstract

Accurately modeling how real-world materials reflect light remains a core challenge in inverse
rendering, largely due to the scarcity of real measured reflectance data. Existing approaches rely
heavily on synthetic datasets with simplified illumination and limited material realism, preventing
models from generalizing to real-world images. We introduce a large-scale polarized reflection and
material dataset of real-world objects, captured with an 8-camera, 346-light Light Stage equipped
with cross/parallel polarization. Our dataset spans 218 everyday objects across five acquisition
dimensions--multiview, multi-illumination, polarization, reflectance separation, and material
attributes--yielding over 1.2M high-resolution images with diffuse-specular separation and
analytically derived diffuse albedo, specular albedo, and surface normals. Using this dataset, we
train and evaluate state-of-the-art inverse and forward rendering models on intrinsic decomposition,
relighting, and sparse-view 3D reconstruction, demonstrating significant improvements in material
separation, illumination fidelity, and geometric consistency. We hope that our work can establish a
new foundation for physically grounded material understanding and enable real-world generalization
beyond synthetic training regimes.

