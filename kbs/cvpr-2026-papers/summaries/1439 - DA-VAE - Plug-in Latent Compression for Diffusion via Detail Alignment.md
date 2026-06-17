---
doc_type: short
full_text: sources/1439 - DA-VAE - Plug-in Latent Compression for Diffusion via Detail Alignment.md
---

# 1439. DA-VAE: Plug-in Latent Compression for Diffusion via Detail Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** DA-VAE: Plug-in Latent Compression for Diffusion via Detail Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_DA-VAE_Plug-in_Latent_Compression_for_Diffusion_via_Detail_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_DA-VAE_Plug-in_Latent_Compression_for_Diffusion_via_Detail_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Reducing the token count is crucial for efficient training and inference of latent diffusion models,
especially at high resolution. A common approach is to build high-compression image tokenizers that
store more information by allocating more channels per token. However, when trained solely with
reconstruction objectives, high-dimensional latent spaces often fail to maintain meaningful
structure, which complicates diffusion training. Existing methods introduce additional objectives,
such as semantic alignment or selective dropout, to enforce structure, but typically require costly
retraining of the diffusion model. In contrast, pretrained diffusion models already exhibit a
structured, lower-dimensional latent space, suggesting a simpler strategy: expand the latent
dimensionality while preserving this structure. To this end, we propose Detail-Aligned VAE (DA-VAE),
which increases the compression ratio of a pretrained VAE with only lightweight adaptation of the
diffusion backbone. DA-VAE imposes an explicit latent layout: the first C channels are inherited
from the pretrained VAE at a base resolution, while additional D channels encode high-resolution
details. We introduce a simple yet effective detail-alignment mechanism that explicitly regularizes
the expanded latent space to preserve the structural properties of the original space defined by the
first C channels. Finally, we present a warm-start fine-tuning strategy that enables 1024 x1024
image generation with Stable Diffusion 3.5 using only 32 x32 tokens, 4xfewer than the original
model, within a compute budget of 5 H100-days. It further enables 2048 x2048 generation with SD3.5,
achieving a 6xspeedup while preserving image quality. We also validate the method and its design
choices quantitatively on ImageNet.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-compression|Image Compression]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/1439 - DA-VAE - Plug-in Latent Compression for Diffusion via Detail Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Xin, You, Zhiyuan, Zhang, Zhoutong, Xue, Tianfan

