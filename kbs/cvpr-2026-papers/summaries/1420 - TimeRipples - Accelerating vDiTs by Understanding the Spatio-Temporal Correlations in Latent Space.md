---
doc_type: short
full_text: sources/1420 - TimeRipples - Accelerating vDiTs by Understanding the Spatio-Temporal Correlations in Latent Space.md
---

# 1420. TimeRipples: Accelerating vDiTs by Understanding the Spatio-Temporal Correlations in Latent Space

**Source type:** CVPR 2026 accepted paper
**Paper title:** TimeRipples: Accelerating vDiTs by Understanding the Spatio-Temporal Correlations in Latent Space
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mao_TimeRipples_Accelerating_vDiTs_by_Understanding_the_Spatio-Temporal_Correlations_in_Latent_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mao_TimeRipples_Accelerating_vDiTs_by_Understanding_the_Spatio-Temporal_Correlations_in_Latent_CVPR_2026_paper.pdf

## Abstract-backed summary

The recent surge in video generation has shown the growing demand for high-quality video synthesis
using large vision models. Existing video generation models are predominantly based on the video
diffusion transformer (vDiT), however, they suffer from substantial inference delay due to
self-attention. While prior studies have focused on reducing redundant computations in
self-attention, they often overlook the inherent spatio-temporal correlations in video streams and
directly leverage sparsity patterns from large language models to reduce attention computations. In
this work, we take a principled approach to accelerate self-attention in vDiTs by leveraging the
spatio-temporal correlations in the latent space. We show that the attention patterns within vDiT
are primarily due to the dominant spatial and temporal correlations at the token channel level.
Based on this insight, we propose a lightweight and adaptive reuse strategy that approximates
attention computations by reusing partial attention scores of spatially or temporally correlated
tokens along individual channels. We demonstrate that our method achieves significantly higher
computational savings (85%) compared to state-of-the-art techniques over 4 vDiTs, while preserving
almost identical video quality (<0.06% loss on VBench).

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1420 - TimeRipples - Accelerating vDiTs by Understanding the Spatio-Temporal Correlations in Latent Space]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mao, Wenxuan, Sun, Yulin, Chen, Aiyue, Lin, Jing, Yao, Yiwu, Gan, Yiming, Zhao, Jieru, Leng, Jingwen, Guo, Minyi, Feng, Yu

