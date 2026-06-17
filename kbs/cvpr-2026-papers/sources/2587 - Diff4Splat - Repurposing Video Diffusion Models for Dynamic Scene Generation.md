---
doc_type: source
venue: CVPR 2026
paper_index: 2587
---

# 2587. Diff4Splat: Repurposing Video Diffusion Models for Dynamic Scene Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_Diff4Splat_Repurposing_Video_Diffusion_Models_for_Dynamic_Scene_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_Diff4Splat_Repurposing_Video_Diffusion_Models_for_Dynamic_Scene_Generation_CVPR_2026_paper.pdf
- Authors: Pan, Panwang, Lin, Chenguo, Li, Chenxin, Zhao, Jingjing, Lin, Yuchen, Li, Haopeng, Lin, Yunlong, Wen, Kairun, Yuan, Yixuan, MU, Yadong
- Local PDF: not downloaded

## Linked summary

- [[summaries/2587 - Diff4Splat - Repurposing Video Diffusion Models for Dynamic Scene Generation]]

## Concepts

- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

We introduce Diff4Splat, a feed-forward framework for dynamic scene generation from a single image.
Our method synergizes the powerful generative priors of video diffusion models with geometric and
motion constraints learned from a large-scale 4D dataset. Given a single image, a camera trajectory,
and an optional text prompt, our model directly predicts a dynamic scene represented by a deformable
3D Gaussian field. This approach captures appearance, geometry, and motion in a single pass,
eliminating the need for test-time optimization or post-hoc processing. At the core of our framework
is a video latent transformer that enhances existing video diffusion models, enabling them to
jointly model spatio-temporal dependencies and predict 3D Gaussian Primitives over time. Supervised
by objectives targeting appearance fidelity, geometric accuracy, and motion consistency, Diff4Splat
generates high-fidelity dynamic scenes within 30 seconds. We demonstrate the effectiveness of
Diff4Splat across video generation, novel view synthesis, and geometry extraction, where it matches
or surpasses optimization-based methods for dynamic scene synthesis while being significantly more
efficient.

