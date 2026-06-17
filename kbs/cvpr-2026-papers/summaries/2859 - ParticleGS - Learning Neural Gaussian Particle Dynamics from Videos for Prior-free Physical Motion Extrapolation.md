---
doc_type: short
full_text: sources/2859 - ParticleGS - Learning Neural Gaussian Particle Dynamics from Videos for Prior-free Physical Motion Extrapolation.md
---

# 2859. ParticleGS: Learning Neural Gaussian Particle Dynamics from Videos for Prior-free Physical Motion Extrapolation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ParticleGS: Learning Neural Gaussian Particle Dynamics from Videos for Prior-free Physical Motion Extrapolation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Quan_ParticleGS_Learning_Neural_Gaussian_Particle_Dynamics_from_Videos_for_Prior-free_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Quan_ParticleGS_Learning_Neural_Gaussian_Particle_Dynamics_from_Videos_for_Prior-free_CVPR_2026_paper.pdf

## Abstract-backed summary

The ability to extrapolate dynamic 3D scenes beyond the observed timeframe is fundamental to
advancing physical world understanding and predictive modeling. Existing dynamic 3D reconstruction
methods have achieved high-fidelity rendering of temporal interpolation, but typically lack physical
consistency in predicting the future. To overcome this issue, we propose ParticleGS, a physics-based
framework that reformulates dynamic 3D scenes as physically grounded systems. ParticleGS comprises
three key components: 1) an encoder that decomposes the scene into static properties and initial
dynamic physical fields; 2) an evolver based on Neural Ordinary Differential Equations (Neural ODEs)
that learns continuous-time dynamics for motion extrapolation; and 3) a decoder that reconstructs 3D
Gaussians from evolved particle states for rendering. Through this design, ParticleGS integrates
physical reasoning into dynamic 3D representations, enabling accurate and consistent prediction of
the future. Experiments show that ParticleGS achieves state-of-the-art performance in extrapolation
while maintaining rendering quality.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/2859 - ParticleGS - Learning Neural Gaussian Particle Dynamics from Videos for Prior-free Physical Motion Extrapolation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Quan, Jinsheng, Miao, Qiaowei, Xu, Yichao, Lin, Zizhuo, Li, Ying, Yang, Wei, Li, Zhihui, Luo, Yawei

