---
doc_type: short
full_text: sources/1392 - DeX-Portrait - Disentangled and Expressive Portrait Animation via Explicit and Latent Motion Representations.md
---

# 1392. DeX-Portrait: Disentangled and Expressive Portrait Animation via Explicit and Latent Motion Representations

**Source type:** CVPR 2026 accepted paper
**Paper title:** DeX-Portrait: Disentangled and Expressive Portrait Animation via Explicit and Latent Motion Representations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_DeX-Portrait_Disentangled_and_Expressive_Portrait_Animation_via_Explicit_and_Latent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_DeX-Portrait_Disentangled_and_Expressive_Portrait_Animation_via_Explicit_and_Latent_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/talking-head-generation|Talking Head Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1392 - DeX-Portrait - Disentangled and Expressive Portrait Animation via Explicit and Latent Motion Representations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Yuxiang, Li, Zhe, Wang, Yanwen, Zhu, Hao, Cao, Xun, Liu, Ligang

