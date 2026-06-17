---
doc_type: source
venue: CVPR 2026
paper_index: 2214
---

# 2214. Remote Sensing Image Super-Resolution for Imbalanced Textures: A Texture-Aware Diffusion Framework

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Remote_Sensing_Image_Super-Resolution_for_Imbalanced_Textures_A_Texture-Aware_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Remote_Sensing_Image_Super-Resolution_for_Imbalanced_Textures_A_Texture-Aware_Diffusion_CVPR_2026_paper.pdf
- Authors: Zhang, Enzhuo, Zhao, Sijie, Muhtar, Dilxat, Li, Zhenshi, Zhang, Xueliang, Xiao, Pengfeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2214 - Remote Sensing Image Super-Resolution for Imbalanced Textures - A Texture-Aware Diffusion Framework]]

## Concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]

## Abstract

Generative diffusion priors have recently achieved state-of-the-art performance in natural image
super-resolution, demonstrating a powerful capability to synthesize photorealistic details. However,
their direct application to remote sensing image super-resolution (RSISR) reveals significant
shortcomings. Unlike natural images, remote sensing images exhibit a unique texture distribution
where ground objects are globally stochastic yet locally clustered, leading to highly imbalanced
textures. This imbalance severely hinders the model's spatial perception. To address this, we
propose TexADiff, a novel framework that begins by estimating a Relative Texture Density Map (RTDM)
to represent the texture distribution. TexADiff then leverages this RTDM in three synergistic ways:
as an explicit spatial conditioning to guide the diffusion process, as a loss modulation term to
prioritize texture-rich regions, and as a dynamic adapter for the sampling schedule. These
modifications are designed to endow the model with explicit texture-aware capabilities. Experiments
demonstrate that TexADiff achieves superior or competitive quantitative metrics. Furthermore,
qualitative results show that our model generates faithful high-frequency details while effectively
suppressing texture hallucinations. This improved reconstruction quality also results in significant
gains in downstream task performance. The source code of our method can be found at
https://github.com/ZezFuture/TexAdiff.

