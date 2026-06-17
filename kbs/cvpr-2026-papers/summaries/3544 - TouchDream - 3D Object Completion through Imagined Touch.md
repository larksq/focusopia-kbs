---
doc_type: short
full_text: sources/3544 - TouchDream - 3D Object Completion through Imagined Touch.md
---

# 3544. TouchDream: 3D Object Completion through Imagined Touch

**Source type:** CVPR 2026 accepted paper
**Paper title:** TouchDream: 3D Object Completion through Imagined Touch
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_TouchDream_3D_Object_Completion_through_Imagined_Touch_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_TouchDream_3D_Object_Completion_through_Imagined_Touch_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/point-cloud-completion|Point Cloud Completion]]

## Source note

- [[sources/3544 - TouchDream - 3D Object Completion through Imagined Touch]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yuanbo, Wang, Xinning, Zhang, Zhaoxuan, Wang, Changlong, Xia, Qianchen, Wei, Xiaopeng, Yang, Xin

