---
doc_type: source
venue: CVPR 2026
paper_index: 3929
---

# 3929. GeoDiff4D: Geometry-Aware Diffusion for 4D Head Avatar Reconstruction

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_GeoDiff4D_Geometry-Aware_Diffusion_for_4D_Head_Avatar_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_GeoDiff4D_Geometry-Aware_Diffusion_for_4D_Head_Avatar_Reconstruction_CVPR_2026_paper.pdf
- Authors: Xu, Chao, Zhao, Xiaochen, Deng, Xiang, Sun, Jingxiang, Di, Donglin, Su, Zhuo, Liu, Yebin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3929 - GeoDiff4D - Geometry-Aware Diffusion for 4D Head Avatar Reconstruction]]

## Concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-avatar-reconstruction|Human Avatar Reconstruction]]

## Abstract

Reconstructing photorealistic and animatable 4D head avatars from a single portrait image remains a
fundamental challenge in computer vision. While diffusion models have enabled remarkable progress in
image and video generation for avatar reconstruction, existing methods primarily rely on 2D priors
and struggle to achieve consistent 3D geometry. We propose a novel framework that leverages
geometry-aware diffusion to distill strong geometry priors for high-fidelity head avatar
reconstruction. Our approach jointly synthesizes portrait images and corresponding surface normals,
while a pose-free expression encoder captures implicit expression representations. Both synthesized
images and expression latents are distilled into 3D Gaussian-based avatars, enabling photorealistic
rendering with accurate geometry. Extensive experiments demonstrate that our method substantially
outperforms state-of-the-art approaches in visual quality, expression fidelity, and cross-identity
generalization, while supporting real-time rendering.

