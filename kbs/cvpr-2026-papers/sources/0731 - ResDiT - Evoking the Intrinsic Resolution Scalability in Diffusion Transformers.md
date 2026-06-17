---
doc_type: source
venue: CVPR 2026
paper_index: 731
---

# 0731. ResDiT: Evoking the Intrinsic Resolution Scalability in Diffusion Transformers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_ResDiT_Evoking_the_Intrinsic_Resolution_Scalability_in_Diffusion_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_ResDiT_Evoking_the_Intrinsic_Resolution_Scalability_in_Diffusion_Transformers_CVPR_2026_paper.pdf
- Authors: Ma, Yiyang, Zhou, Feng, Yin, Xuedan, Cao, Pu, Dang, Yonghao, Yin, Jianqin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0731 - ResDiT - Evoking the Intrinsic Resolution Scalability in Diffusion Transformers]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Leveraging pre-trained Diffusion Transformers (DiTs) for high-resolution (HR) image synthesis often
leads to spatial layout collapse and degraded texture fidelity. Prior work mitigates these issues
with complex pipelines that first perform a base-resolution (i.e., training-resolution) denoising
process to guide HR generation. We instead explore the intrinsic generative mechanisms of DiTs and
propose ResDiT, a training-free method that scales resolution efficiently. We identify the core
factor governing spatial layout, position embeddings (PEs), and show that the original PEs encode
incorrect positional information when extrapolated to HR, which triggers layout collapse. To address
this, we introduce a PE scaling technique that rectifies positional encoding under resolution
changes. To further remedy low-fidelity details, we develop a local-enhancement mechanism grounded
in base-resolution local attention. We design a patch-level fusion module that aggregates global and
local cues, together with a Gaussian-weighted splicing strategy that eliminates grid artifacts.
Comprehensive evaluations demonstrate that ResDiT consistently delivers high-fidelity,
high-resolution image synthesis and integrates seamlessly with downstream tasks, including spatially
controlled generation.

