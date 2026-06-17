---
doc_type: short
full_text: sources/3279 - TopoMesh - High-Fidelity Mesh Autoencoding via Topological Unification.md
---

# 3279. TopoMesh: High-Fidelity Mesh Autoencoding via Topological Unification

**Source type:** CVPR 2026 accepted paper
**Paper title:** TopoMesh: High-Fidelity Mesh Autoencoding via Topological Unification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_TopoMesh_High-Fidelity_Mesh_Autoencoding_via_Topological_Unification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_TopoMesh_High-Fidelity_Mesh_Autoencoding_via_Topological_Unification_CVPR_2026_paper.pdf

## Abstract-backed summary

The dominant paradigm for high-fidelity 3D generation relies on a VAE-Diffusion pipeline, where the
VAE's reconstruction capability sets a firm upper bound on generation quality. A fundamental
challenge limiting existing VAEs is the representation mismatch between ground-truth meshes and
network predictions: GT meshes have arbitrary, variable topology, while VAEs typically predict
fixed-structure implicit fields (e.g., SDF on regular grids). This inherent misalignment prevents
establishing explicit mesh-level correspondences, forcing prior work to rely on indirect supervision
signals such as SDF or rendering losses. Consequently, fine geometric details, particularly sharp
features, are poorly preserved during reconstruction. To address this, we introduce TopoMesh, a
sparse voxel-based VAE that unifies both GT and predicted meshes under a shared Dual Marching Cubes
(DMC) topological framework. Specifically, we convert arbitrary input meshes into DMC-compliant
representations via a remeshing algorithm that preserves sharp edges using an Linfinity distance
metric. Our decoder outputs meshes in the same DMC format, ensuring that both predicted and target
meshes share identical topological structures. This establishes explicit correspondences at the
vertex and face level, allowing us to derive explicit mesh-level supervision signals for topology,
vertex positions, and face orientations with clear gradients. Our sparse VAE architecture employs
this unified framework and is trained with Teacher Forcing and progressive resolution training for
stable and efficient convergence. Extensive experiments demonstrate that TopoMesh significantly
outperforms existing VAEs in reconstruction fidelity, achieving superior preservation of sharp
features and geometric details, as shown in Fig. 1.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]

## Source note

- [[sources/3279 - TopoMesh - High-Fidelity Mesh Autoencoding via Topological Unification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Guan, Li, Xiu, Chen, Rui, Yi, Xuanyu, Lin, Jing, Chen, Chia Hao, Liu, Jiahang, Zhang, Song-Hai, Zhang, Jianfeng

