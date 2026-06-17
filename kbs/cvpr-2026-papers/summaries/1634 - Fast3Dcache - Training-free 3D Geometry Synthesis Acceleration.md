---
doc_type: short
full_text: sources/1634 - Fast3Dcache - Training-free 3D Geometry Synthesis Acceleration.md
---

# 1634. Fast3Dcache: Training-free 3D Geometry Synthesis Acceleration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fast3Dcache: Training-free 3D Geometry Synthesis Acceleration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Fast3Dcache_Training-free_3D_Geometry_Synthesis_Acceleration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Fast3Dcache_Training-free_3D_Geometry_Synthesis_Acceleration_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have achieved impressive generative quality across modalities like 2D images,
videos, and 3D shapes, but their inference remains computationally expensive due to the iterative
denoising process. While recent caching-based methods effectively reuse redundant computations to
speed up 2D and video generation, directly applying these techniques to 3D diffusion models can
severely disrupt geometric consistency. In 3D synthesis, even minor numerical errors in cached
latent features accumulate, causing structural artifacts and topological inconsistencies. To
overcome this limitation, we propose Fast3Dcache, a training-free geometry-aware caching framework
that accelerates 3D diffusion inference while preserving geometric fidelity. Our method introduces a
Predictive Caching Scheduler Constraint (PCSC) to dynamically determine cache quotas according to
voxel stabilization patterns and a Spatiotemporal Stability Criterion (SSC) to select stable
features for reuse based on velocity magnitude and acceleration criterion. Comprehensive experiments
show that Fast3Dcache accelerates inference significantly, achieving up to a 27.12% speed-up and a
54.83% reduction in FLOPs, with minimal degradation in geometric quality as measured by Chamfer
Distance (2.48%) and F-Score (1.95%).

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1634 - Fast3Dcache - Training-free 3D Geometry Synthesis Acceleration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Mengyu, Yang, Yanming, Xu, Chenyi, Song, Chenxi, Zuo, Yufan, Zhao, Tong, Li, Ruibo, Zhang, Chi

