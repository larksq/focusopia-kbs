---
doc_type: short
full_text: sources/1124 - Multi-Scale Local Speculative Decoding for Image Generation.md
---

# 1124. Multi-Scale Local Speculative Decoding for Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-Scale Local Speculative Decoding for Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peruzzo_Multi-Scale_Local_Speculative_Decoding_for_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peruzzo_Multi-Scale_Local_Speculative_Decoding_for_Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive (AR) models have achieved remarkable success in image synthesis, yet their sequential
nature imposes significant latency constraints. Speculative Decoding offers a promising avenue for
acceleration, but existing approaches are limited by token-level ambiguity and lack of spatial
awareness. In this work, we introduce Multi-Scale Local Speculative Decoding (MuLo-SD), a novel
framework that combines multi-resolution drafting with spatially informed verification to accelerate
AR image generation. Our method leverages a low-resolution drafter paired with an up-sampling step
to propose candidate image tokens, which are then verified in parallel by a high-resolution target
model. Crucially, we incorporate a local rejection and resampling mechanism, enabling efficient
correction of draft errors by focusing on spatial neighborhoods rather than raster-scan resampling
after the first rejection. When integrated with parallel decoding resampling, \methodname achieves
substantial speedups -- up to 5x -- outperforming both speculative decoding and parallel decoding
baselines in terms of acceleration, while maintaining comparable semantic alignment and perceptual
quality. These results are validated using GenEval, DPG-Bench, and FID/HPSv2 on the MS-COCO 5k
validation split. Extensive ablations highlight the impact of up-sampling design, probability
pooling, and local rejection and resampling with neighborhood expansion. Our approach sets a new
state-of-the-art in speculative decoding for image synthesis, bridging the gap between efficiency
and fidelity.

## Key concepts

- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1124 - Multi-Scale Local Speculative Decoding for Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peruzzo, Elia, Sautière, Guillaume, Habibian, Amirhossein

