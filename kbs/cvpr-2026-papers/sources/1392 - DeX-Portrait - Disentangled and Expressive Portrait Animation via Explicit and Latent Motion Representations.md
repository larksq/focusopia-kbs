---
doc_type: source
venue: CVPR 2026
paper_index: 1392
---

# 1392. DeX-Portrait: Disentangled and Expressive Portrait Animation via Explicit and Latent Motion Representations

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_DeX-Portrait_Disentangled_and_Expressive_Portrait_Animation_via_Explicit_and_Latent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_DeX-Portrait_Disentangled_and_Expressive_Portrait_Animation_via_Explicit_and_Latent_CVPR_2026_paper.pdf
- Authors: Shi, Yuxiang, Li, Zhe, Wang, Yanwen, Zhu, Hao, Cao, Xun, Liu, Ligang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1392 - DeX-Portrait - Disentangled and Expressive Portrait Animation via Explicit and Latent Motion Representations]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/talking-head-generation|Talking Head Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Portrait animation from a single source image and a driving video is a long-standing problem. Recent
approaches tend to adopt diffusion-based image/video generation models for realistic and expressive
animation. However, none of these diffusion models realizes high-fidelity disentangled control
between the head pose and facial expression, hindering applications like expression-only or
pose-only editing and animation. To address this, we propose DeX-Portrait, a novel approach capable
of generating expressive portrait animation driven by disentangled pose and expression signals.
Specifically, we represent the pose as an explicit global transformation and the expression as an
implicit latent code. First, we design a powerful motion trainer to learn both pose and expression
encoders for extracting precise and decomposed driving signals. Then we propose to inject the pose
transformation into the diffusion model through a dual-branch conditioning mechanism, and the
expression latent through cross attention. Finally, we design a progressive hybrid classifier-free
guidance for more faithful identity consistency. Experiments show that our method outperforms
state-of-the-art baselines on both animation quality and disentangled controllability.

