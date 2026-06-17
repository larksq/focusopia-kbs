---
doc_type: source
venue: CVPR 2026
paper_index: 2776
---

# 2776. PixelDiT: Pixel Diffusion Transformers for Image Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_PixelDiT_Pixel_Diffusion_Transformers_for_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_PixelDiT_Pixel_Diffusion_Transformers_for_Image_Generation_CVPR_2026_paper.pdf
- Authors: Yu, Yongsheng, Xiong, Wei, Nie, Weili, Sheng, Yichen, Liu, Shiqiu, Luo, Jiebo
- Local PDF: not downloaded

## Linked summary

- [[summaries/2776 - PixelDiT - Pixel Diffusion Transformers for Image Generation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Latent-space modeling has been the standard for Diffusion Transformers (DiTs). However, it relies on
a two-stage pipeline where the pretrained autoencoder introduces lossy reconstruction, leading to
error accumulation while hindering joint optimization. To address these issues, we propose PixelDiT,
a single-stage, end-to-end model that eliminates the need for the autoencoder and learns the
diffusion process directly in the pixel space. PixelDiT adopts a fully transformer-based
architecture shaped by a dual-level design: a patch-level DiT that captures global semantics and a
pixel-level DiT that refines texture details, enabling efficient training of a pixel-space diffusion
model while preserving fine details. PixelDiT achieves 1.61 FID on ImageNet 256 and 1.81 FID on
ImageNet 512, surpassing existing pixel generative models by a large margin. We further extend
PixelDiT to text-to-image generation and pretrain it at the 1024^ 2 resolution in pixel space. It
achieves 0.74 on GenEval and 83.5 on DPG-bench, approaching the best latent diffusion models.

