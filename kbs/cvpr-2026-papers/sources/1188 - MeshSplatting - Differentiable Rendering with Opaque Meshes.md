---
doc_type: source
venue: CVPR 2026
paper_index: 1188
---

# 1188. MeshSplatting: Differentiable Rendering with Opaque Meshes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Held_MeshSplatting_Differentiable_Rendering_with_Opaque_Meshes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Held_MeshSplatting_Differentiable_Rendering_with_Opaque_Meshes_CVPR_2026_paper.pdf
- Authors: Held, Jan, Son, Sanghyun, Vandeghen, Renaud, Rebain, Daniel, Gadelha, Matheus, Zhou, Yi, Cioppa, Anthony, Lin, Ming C., Van Droogenbroeck, Marc, Tagliasacchi, Andrea
- Local PDF: not downloaded

## Linked summary

- [[summaries/1188 - MeshSplatting - Differentiable Rendering with Opaque Meshes]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Abstract

Primitive-based splatting methods like 3D Gaussian Splatting (3DGS) have revolutionized novel view
synthesis with real-time rendering. However, their point-based representations remain incompatible
with mesh-based pipelines that power AR/VR and game engines. We present Mesh Splatting, a mesh-based
reconstruction approach that jointly optimizes geometry and appearance through differentiable
rendering. By enforcing connectivity via restricted Delaunay triangulation and refining surface
consistency, Mesh Splatting creates end-to-end smooth, high-fidelity meshes that render efficiently
in real-time engines. On Mip-NeRF360 and Tanks&Temples, it boosts PSNR by +0.69dB, while training 2x
faster and using 2x less memory, bridging neural rendering and interactive 3D graphics for seamless
real-time scene interaction. The project page is available at https://meshsplatting.github.io/.

