---
doc_type: short
full_text: sources/0499 - PixelRush - Ultra-Fast, Training-Free High-Resolution Image Generation via One-step Diffusion.md
---

# 0499. PixelRush: Ultra-Fast, Training-Free High-Resolution Image Generation via One-step Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** PixelRush: Ultra-Fast, Training-Free High-Resolution Image Generation via One-step Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lai_PixelRush_Ultra-Fast_Training-Free_High-Resolution_Image_Generation_via_One-step_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lai_PixelRush_Ultra-Fast_Training-Free_High-Resolution_Image_Generation_via_One-step_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Pre-trained diffusion models excel at generating high-quality images but remain inherently limited
by their native training resolution. Recent training-free approaches have attempted to overcome this
constraint by introducing interventions during the denoising process; however, these methods incur
substantial computational overhead, often requiring more than five minutes to produce a single 4K
image.In this paper, we present PixelRush, the first tuning-free framework for practical
high-resolution text-to-image generation. Our method builds upon the established patch-based
inference paradigm but eliminates the need for multiple inversion and regeneration cycles. Instead,
PixelRush enables efficient patch-based denoising within a low-step regime. To address artifacts
introduced by patch blending in few-step generation, we propose a seamless blending strategy.
Furthermore, we mitigate over-smoothing effects through a noise injection mechanism. PixelRush
delivers exceptional efficiency, generating 4K images in approximately 20 seconds representing a
10xto 35xspeedup over state-of-the-art methods while maintaining superior visual fidelity. Extensive
experiments validate both the performance gains and the quality of outputs achieved by our approach.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0499 - PixelRush - Ultra-Fast, Training-Free High-Resolution Image Generation via One-step Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lai, Hong-Phuc, Nguyen, Phong, Tran, Anh

