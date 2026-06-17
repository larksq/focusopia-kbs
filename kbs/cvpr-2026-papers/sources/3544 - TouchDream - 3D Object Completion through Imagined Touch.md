---
doc_type: source
venue: CVPR 2026
paper_index: 3544
---

# 3544. TouchDream: 3D Object Completion through Imagined Touch

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_TouchDream_3D_Object_Completion_through_Imagined_Touch_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_TouchDream_3D_Object_Completion_through_Imagined_Touch_CVPR_2026_paper.pdf
- Authors: Wang, Yuanbo, Wang, Xinning, Zhang, Zhaoxuan, Wang, Changlong, Xia, Qianchen, Wei, Xiaopeng, Yang, Xin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3544 - TouchDream - 3D Object Completion through Imagined Touch]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/point-cloud-completion|Point Cloud Completion]]

## Abstract

Point cloud completion is crucial for robust 3D perception but remains challenging. Coarse-to-fine
methods can lead to unconstrained local guesses in the absence of key structures, whereas
diffusion-based approaches may introduce geometric inconsistencies. To overcome these limitations,
we present TouchDream, a novel framework that leverages a diffusion model to `dream' of tactile
sensing on object surfaces, which reformulates the sensing process as a learnable generative
modeling task. Unlike visual cues, tactile data provides rich local geometry that can be directly
converted into 3D space for point fusion, offering a powerful guide for detail-aware completion.
Specifically, our approach generate compact tactile latent representations conditioned on coarse
points and sampled touch poses. These generated touches are then used to optimize the coarse
geometry. Extensive experiments show that our TouchDream model achieves the state-of-the-art
performance.

