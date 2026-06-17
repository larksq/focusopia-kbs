---
doc_type: source
venue: CVPR 2026
paper_index: 3821
---

# 3821. GHPT: Real-Time Relightable Gaussian Splatting using Hybrid Path Tracing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bo_GHPT_Real-Time_Relightable_Gaussian_Splatting_using_Hybrid_Path_Tracing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bo_GHPT_Real-Time_Relightable_Gaussian_Splatting_using_Hybrid_Path_Tracing_CVPR_2026_paper.pdf
- Authors: Bo, Jinyang, Dou, Fan, Quan, Wenrui, Liu, Shangxun, Xu, Yang, Zhang, Yuhe, Li, Kang, Geng, Guohua
- Local PDF: not downloaded

## Linked summary

- [[summaries/3821 - GHPT - Real-Time Relightable Gaussian Splatting using Hybrid Path Tracing]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

3D Gaussian splatting (3DGS) has emerged as a promising approach for high-fidelity 3D scene
representation. However, relighting and composition of Gaussian splatting remain challenging because
path tracing is not directly applicable. Existing relighting methods for Gaussian splatting
typically adopt either approximate rendering formulations or rely on Gaussian ray tracing, yielding
low relighting performance and low rendering efficiency. To address these limitations, we propose
Gaussian hybrid path tracing (GHPT), a three-stage framework to acquire relightable Gaussian
splatting models. The first stage utilizes planar-based Gaussian splatting reconstruction
representation (PGSR) to enable multi-view consistent depth rendering and reconstruct the surface
mesh of a scene. The second stage performs physically-based differentiable rendering on the obtained
mesh to reconstruct the material maps and the environment map. The third stage utilizes factorized
inverse path tracing (FIPT) on the G-buffer rendered by the PGSR, and visibility and indirect
illumination are evaluated by hardware-accelerated ray tracing on the mesh with the material maps
and the environment map reconstructed in the second stage. Experiments demonstrate that the
relighting performance of GHPT outperforms the baselines, and our method can perform real-time
relighting and composition of Gaussian splatting.

