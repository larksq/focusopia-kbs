---
doc_type: short
full_text: sources/2973 - Similarity-Consistent Likelihood Diffusion enables Hidden Person Detection from Wall Reflections.md
---

# 2973. Similarity-Consistent Likelihood Diffusion enables Hidden Person Detection from Wall Reflections

**Source type:** CVPR 2026 accepted paper
**Paper title:** Similarity-Consistent Likelihood Diffusion enables Hidden Person Detection from Wall Reflections
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Similarity-Consistent_Likelihood_Diffusion_enables_Hidden_Person_Detection_from_Wall_Reflections_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Similarity-Consistent_Likelihood_Diffusion_enables_Hidden_Person_Detection_from_Wall_Reflections_CVPR_2026_paper.pdf

## Abstract-backed summary

Non-line-of-sight (NLOS) imaging seeks to recover hidden-scene information from indirect light
transport beyond the direct line of sight. Existing NLOS methods can be broadly categorized into
active and passive approaches. Active methods rely on controlled illumination and time-resolved
sensors, but their dependence on specialized and expensive hardware limits practical deployment.
Passive methods instead use steady-state or uncontrolled indirect reflections with conventional
sensors, but often suffer from weak signals, unstable observations, and insufficient measurement
constraints. In this paper, we present the Similarity-Likelihood Diffusion Network (SLD-Net) for
corner-camera hidden-person imaging from multi-exposure wall observations. SLD-Net consists of two
stages: DeLi-Inversion estimates an initial reconstruction and a pixel-wise precision map to
construct a heteroscedastic pseudo-likelihood, and SiCo-Diffusion incorporates this likelihood into
deterministic DDIM sampling and fuses it with the diffusion prior via annealed Bayesian precision
updating, producing reproducible and measurement-consistent reconstructions. Experiments on the
Reflect-Corridor and Reflect-Room datasets demonstrate consistent improvements over generic,
physics-inspired, and NLOS-specific baselines. SLD-Net improves PSNR from 13.84 to 15.58 dB and
reduces FID from 264.91 to 73.54 on Reflect-Corridor, and improves PSNR from 11.58 to 12.49 dB and
reduces FID from 177.05 to 26.89 on Reflect-Room.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2973 - Similarity-Consistent Likelihood Diffusion enables Hidden Person Detection from Wall Reflections]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Zhiwen, Zhou, Hao, Qi, Huiyu, Huang, Zhao, Zhang, Guangyuan, Jiang, Shaowei, Tang, Wenwen, Yang, Bin, Liu, Jin, Zhang, Xiaoshuai, Huang, Xingru

