---
doc_type: short
full_text: sources/4012 - PixARMesh - Autoregressive Mesh-Native Single-View Scene Reconstruction.md
---

# 4012. PixARMesh: Autoregressive Mesh-Native Single-View Scene Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** PixARMesh: Autoregressive Mesh-Native Single-View Scene Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_PixARMesh_Autoregressive_Mesh-Native_Single-View_Scene_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_PixARMesh_Autoregressive_Mesh-Native_Single-View_Scene_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce PixARMesh, a method to autoregressively reconstruct complete 3D indoor scene meshes
directly from a single RGB image. Unlike prior methods that rely on implicit signed distance fields
and post-hoc layout optimization, PixARMesh jointly predicts object layout and geometry within a
unified model, producing coherent and artist-ready meshes in a single forward pass. Building on
recent advances in mesh generative models, we augment a point-cloud encoder with pixel-aligned image
features and global scene context via cross-attention, enabling accurate spatial reasoning from a
single image. Scenes are generated autoregressively from a unified token stream containing context,
pose, and mesh, yielding compact meshes with high-fidelity geometry. Experiments on synthetic and
real-world datasets show that PixARMesh achieves state-of-the-art reconstruction quality while
producing lightweight, high-quality meshes ready for downstream applications.

## Key concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/4012 - PixARMesh - Autoregressive Mesh-Native Single-View Scene Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Xiang, Yoo, Sohyun, Wu, Hongrui, Li, Chuan, Xie, Jianwen, Tu, Zhuowen

