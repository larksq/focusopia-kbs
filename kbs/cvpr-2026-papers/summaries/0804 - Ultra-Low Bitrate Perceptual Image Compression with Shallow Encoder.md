---
doc_type: short
full_text: sources/0804 - Ultra-Low Bitrate Perceptual Image Compression with Shallow Encoder.md
---

# 0804. Ultra-Low Bitrate Perceptual Image Compression with Shallow Encoder

**Source type:** CVPR 2026 accepted paper
**Paper title:** Ultra-Low Bitrate Perceptual Image Compression with Shallow Encoder
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Ultra-Low_Bitrate_Perceptual_Image_Compression_with_Shallow_Encoder_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Ultra-Low_Bitrate_Perceptual_Image_Compression_with_Shallow_Encoder_CVPR_2026_paper.pdf

## Abstract-backed summary

Ultra-low bitrate image compression (below 0.05 bits per pixel) is increasingly critical for
bandwidth-constrained and computation-limited encoding scenarios such as edge devices. Existing
frameworks typically rely on large pretrained encoders (e.g., VAEs or tokenizer-based models) and
perform transform coding within their generative latent space. While these approaches achieve
impressive perceptual fidelity, their reliance on heavy encoder networks makes them unsuitable for
deployment on weak sender devices. In this work, we explore the feasibility of applying shallow
encoders for ultra-low bitrate compression and propose a novel Asymmetric Extreme Image Compression
(AEIC) framework that pursues simultaneously encoding simplicity and decoding quality. Specifically,
AEIC employs moderate or even shallow encoder networks, while leveraging an one-step diffusion
decoder to maintain high-fidelity and high-realism reconstructions under extreme bitrates. To
further enhance the efficiency of shallow encoders, we design a dual-side feature distillation
scheme that transfers knowledge from AEIC with moderate encoders to its shallow encoder variants.
Experiments show that AEIC not only outperforms existing methods on rate-distortion-perception
performance at ultra-low bitrates, but also delivers exceptional encoding efficiency for 35.8 FPS on
1080P images, while maintaining competitive decoding speed compared to existing methods. Code is
available at https://github.com/LuizScarlet/AEIC.

## Key concepts

- [[concepts/image-compression|Image Compression]]
- [[concepts/learned-image-compression|Learned Image Compression]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/0804 - Ultra-Low Bitrate Perceptual Image Compression with Shallow Encoder]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Tianyu, Liu, Dong, Chen, Chang Wen

