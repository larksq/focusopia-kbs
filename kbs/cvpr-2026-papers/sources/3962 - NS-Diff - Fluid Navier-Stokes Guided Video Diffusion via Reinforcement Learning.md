---
doc_type: source
venue: CVPR 2026
paper_index: 3962
---

# 3962. NS-Diff: Fluid Navier-Stokes Guided Video Diffusion via Reinforcement Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_NS-Diff_Fluid_Navier-Stokes_Guided_Video_Diffusion_via_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_NS-Diff_Fluid_Navier-Stokes_Guided_Video_Diffusion_via_Reinforcement_Learning_CVPR_2026_paper.pdf
- Authors: Deng, Zijun, Peng, Yuxin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3962 - NS-Diff - Fluid Navier-Stokes Guided Video Diffusion via Reinforcement Learning]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

While recent video generation models achieve impressive visual quality, generating physically
plausible videos remains challenging, especially for fluid dynamics and rigid-body motions. To
address this, we present **NS-Diff**, a physics-guided reinforcement learning framework for video
diffusion. First, we design a noise-robust physical dynamics detector that distinguishes rigid and
fluid regions by analyzing motion in noisy latent frames. Second, we introduce a Physics-Conditioned
Latent Injection module, which encodes velocity fields, deformation gradients, and material masks,
and injects them into the DiT denoiser via cross-attention. Third, we introduce a reinforcement
learning optimization module that enforces simplified Navier-Stokes constraints on fluid dynamics
and minimum-jerk principles on rigid bodies through policy gradients. Experiments on PhysVideoBench,
UCF, and MSR-VTT show that our approach reduces jerk errors by 43%, decreases fluid divergence by
33%, and improves FVD by 22.7%, achieving higher physical plausibility and visual quality.

