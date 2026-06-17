---
doc_type: short
full_text: sources/2660 - DuoMo - Dual Motion Diffusion for World-Space Human Reconstruction.md
---

# 2660. DuoMo: Dual Motion Diffusion for World-Space Human Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** DuoMo: Dual Motion Diffusion for World-Space Human Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_DuoMo_Dual_Motion_Diffusion_for_World-Space_Human_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_DuoMo_Dual_Motion_Diffusion_for_World-Space_Human_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

We present DuoMo, a generative method that recovers human motion in world-space coordinates from
unconstrained videos with noisy or incomplete observations. Reconstructing such motion requires
solving a fundamental trade-off: generalizing from diverse and noisy video inputs while maintaining
global motion consistency. Our approach addresses this problem by factorizing motion learning into
two diffusion models. The camera-space model first estimates motion from videos in camera
coordinates. The world-space model then lifts this initial estimate into world coordinates and
refines it to be globally consistent. Together, the two models can reconstruct motion across diverse
scenes and trajectories, even from highly noisy or incomplete observations. Moreover, our
formulation is general, generating the motion of mesh vertices directly (bypassing parametric
models). DuoMo achieves state-of-the-art performance. On EMDB, our method obtains a 16% reduction in
world-space MPJPE error while maintaining low foot skating. On RICH, it obtains a 30% reduction in
world-space MPJPE error. Project page: yufu-wang.github.io/duomo/

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]

## Source note

- [[sources/2660 - DuoMo - Dual Motion Diffusion for World-Space Human Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yufu, Ng, Evonne, Shin, Soyong, Khirodkar, Rawal, Dong, Yuan, Su, Zhaoen, Park, Jinhyung, Kitani, Kris, Richard, Alexander, Prada, Fabian, Zollhöfer, Michael

