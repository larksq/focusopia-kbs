---
doc_type: source
venue: CVPR 2026
paper_index: 2986
---

# 2986. Enhancing Spatial Understanding in Image Generation via Reward Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Enhancing_Spatial_Understanding_in_Image_Generation_via_Reward_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Enhancing_Spatial_Understanding_in_Image_Generation_via_Reward_Modeling_CVPR_2026_paper.pdf
- Authors: Tang, Zhenyu, Feng, Chaoran, Deng, Yufan, Wu, Jie, Li, Xiaojie, Wang, Rui, Chen, Yunpeng, Zhou, Daquan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2986 - Enhancing Spatial Understanding in Image Generation via Reward Modeling]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Recent progress in text-to-image generation has greatly advanced visual fidelity and creativity, but
it has also imposed higher demands on prompt complexity--particularly in encoding intricate spatial
relationships. In such cases, achieving satisfactory results often requires multiple sampling
attempts.To address this challenge, we introduce a novel method that strengthens the spatial
understanding of current image generation models. We first construct the SpatialReward-Dataset with
over 80k preference pairs. Building on this dataset, we build SpatialScore, a reward model designed
to evaluate the accuracy of spatial relationships in text-to-image generation, achieving performance
that even surpasses leading proprietary models on spatial evaluation.We further demonstrate that
this reward model effectively enables online reinforcement learning for the complex spatial
generation. Extensive experiments across multiple benchmarks show that our specialized reward model
yields significant and consistent gains in spatial understanding for image generation. All models
and datasets will be released.

