---
doc_type: short
full_text: sources/4057 - DiT-IC - Aligned Diffusion Transformer for Efficient Image Compression.md
---

# 4057. DiT-IC: Aligned Diffusion Transformer for Efficient Image Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiT-IC: Aligned Diffusion Transformer for Efficient Image Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_DiT-IC_Aligned_Diffusion_Transformer_for_Efficient_Image_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_DiT-IC_Aligned_Diffusion_Transformer_for_Efficient_Image_Compression_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based image compression has recently shown outstanding perceptual fidelity, yet its
practicality is hindered by prohibitive sampling overhead and high memory usage.Most existing
diffusion codecs employ UNet architectures, where hierarchical downsampling forces diffusion to
operate in shallow latent spaces (typically with only 8xspatial downscaling), resulting in excessive
computation.In contrast, conventional VAE-based codecs work in much deeper latent domains
(16x-64xdownscaled), motivating a key question:Can diffusion operate effectively in such compact
latent spaces without compromising reconstruction quality?To address this, we introduce DiT-IC--an
Aligned Diffusion Transformer for Image Compression--which replaces the UNet with a Diffusion
Transformer capable of performing diffusion in latent space entirely at 32xdownscaled
resolution.DiT-IC adapts a pretrained text-to-image multi-step DiT into a single-step reconstruction
model through three key alignment mechanisms:(1) a variance-guided reconstruction flow that adapts
denoising strength to latent uncertainty for efficient reconstruction;(2) a self-distillation
alignment that enforces consistency with encoder-defined latent geometry to enable one-step
diffusion; and(3) a latent-conditioned guidance that replaces text prompts with semantically aligned
latent conditions, enabling text-free inference.With these designs, DiT-IC achieves state-of-the-art
perceptual quality while offering up to 30x faster decoding and drastically lower memory usage than
existing diffusion-based codecs. Remarkably, it can reconstruct 2048x2048 images on a 16 GB laptop
GPU.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/image-compression|Image Compression]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/4057 - DiT-IC - Aligned Diffusion Transformer for Efficient Image Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Junqi, Lu, Ming, Li, Xingchen, Ke, Anle, Zhang, Ruiqi, Ma, Zhan

