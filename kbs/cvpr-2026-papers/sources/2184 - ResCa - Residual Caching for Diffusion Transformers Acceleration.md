---
doc_type: source
venue: CVPR 2026
paper_index: 2184
---

# 2184. ResCa: Residual Caching for Diffusion Transformers Acceleration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fang_ResCa_Residual_Caching_for_Diffusion_Transformers_Acceleration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fang_ResCa_Residual_Caching_for_Diffusion_Transformers_Acceleration_CVPR_2026_paper.pdf
- Authors: Fang, Haipeng, Li, Yu, Tang, Fan, Lu, Yixing, Cao, Juan, Tang, Sheng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2184 - ResCa - Residual Caching for Diffusion Transformers Acceleration]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Diffusion transformers have achieved remarkable progress in high-quality image and video generation,
but their computational overhead remains a significant challenge. Existing token reduction-based
acceleration techniques, such as caching and merging, attempt to reduce this cost from both temporal
and spatial perspectives, but often compromise generation quality by introducing non-updated or
non-self denosing directions. In this paper, we propose Residual Caching (ResCa), a novel,
training-free framework that introduces a proxy denoising perspective to overcome these limitations.
ResCa achieves acceleration while maintaining a denoising trajectory that is both self and updated.
The core idea is to perform true denoising on only one proxy token within each trajectory-based
cluster, and use its computed multi-order residuals to guide the simulated denoising of all other
tokens. ResCa can be seamlessly integrated into various diffusion models, including DiT, FLUX, and
HunyuanVideo. Extensive quantitative and qualitative experiments demonstrate the effectiveness of
our method, achieving up to a 5.5 times acceleration in GFLOPs while maintaining near-lossless
generation quality on FLUX. Project page: https://fanghaipeng.github.io/ResCa.

