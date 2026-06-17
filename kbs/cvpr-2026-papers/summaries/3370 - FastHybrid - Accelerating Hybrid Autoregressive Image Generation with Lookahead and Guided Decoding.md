---
doc_type: short
full_text: sources/3370 - FastHybrid - Accelerating Hybrid Autoregressive Image Generation with Lookahead and Guided Decoding.md
---

# 3370. FastHybrid: Accelerating Hybrid Autoregressive Image Generation with Lookahead and Guided Decoding

**Source type:** CVPR 2026 accepted paper
**Paper title:** FastHybrid: Accelerating Hybrid Autoregressive Image Generation with Lookahead and Guided Decoding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_FastHybrid_Accelerating_Hybrid_Autoregressive_Image_Generation_with_Lookahead_and_Guided_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_FastHybrid_Accelerating_Hybrid_Autoregressive_Image_Generation_with_Lookahead_and_Guided_CVPR_2026_paper.pdf

## Abstract-backed summary

Autoregressive (AR) models have achieved remarkable success in natural language processing, yet
their application to image generation faces significant challenges. When implementing VQ-based
decoders for autoregressive image generation, the generated images typically preserve semantic
information but struggle with fine-grained details. Recent hybrid AR image generation approaches
address these issues by integrating diffusion models as decoder heads, enabling more high-fidelity
generation. However, the diffusion-based denoising process introduces significant computational
overhead during inference.To accelerate hybrid AR image generation, we propose the Lookahead
Decoding Strategy, which integrates the strengths of autoregressive and diffusion models by
separating the process into two complementary branches: semantic prediction and detail refinement.
The autoregressive branch captures high-level semantic structures while refining coarse predictions
made by the parallel. Furthermore, we introduce Guided Diffusion Sampling to steer the diffusion
denoising trajectory, significantly reducing the number of denoising steps. Extensive experiments
demonstrate that our approach provides an effective solution for accelerating hybrid AR image
generation models.

## Key concepts

- [[concepts/autoregressive-image-generation|Autoregressive Image Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]

## Source note

- [[sources/3370 - FastHybrid - Accelerating Hybrid Autoregressive Image Generation with Lookahead and Guided Decoding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Zhengguo, Zhang, Fang, Hua, Yongxiang, Li, Bocheng, Zhang, Wentao, Xu, Linli

