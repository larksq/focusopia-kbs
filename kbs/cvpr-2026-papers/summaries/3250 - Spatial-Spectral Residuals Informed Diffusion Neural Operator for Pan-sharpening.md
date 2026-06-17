---
doc_type: short
full_text: sources/3250 - Spatial-Spectral Residuals Informed Diffusion Neural Operator for Pan-sharpening.md
---

# 3250. Spatial-Spectral Residuals Informed Diffusion Neural Operator for Pan-sharpening

**Source type:** CVPR 2026 accepted paper
**Paper title:** Spatial-Spectral Residuals Informed Diffusion Neural Operator for Pan-sharpening
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Spatial-Spectral_Residuals_Informed_Diffusion_Neural_Operator_for_Pan-sharpening_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Spatial-Spectral_Residuals_Informed_Diffusion_Neural_Operator_for_Pan-sharpening_CVPR_2026_paper.pdf

## Abstract-backed summary

Pan-sharpening, a fundamental image preprocessing technique in remote sensing, aims to generate
spatially and spectrally enriched multispectral imagery by integrating complementary information
from texture-rich panchromatic (PAN) images and paired low-resolution multispectral (LRMS)
counterparts. Although recent generative diffusion models have achieved impressive fusion quality,
these performance gains often come with substantial computational costs, rendering them impractical
for resource-constrained scenarios common in remote sensing applications. This work introduces a
function-space diffusion model built upon a neural operator architecture that achieves compelling
performance with promising efficiency. Specifically, our framework replaces the standard
attention-based denoising backbone with a Galerkin-type neural operator, significantly reducing
computational complexity while maintaining excellent representational capacity. Furthermore, by
explicitly integrating pixel-wise spatial-spectral consistency residuals into each reverse diffusion
step, our method establishes a fine-grained, closed-loop guidance mechanism that dynamically
calibrates spatial details and spectral fidelity throughout the generation process. Extensive
experiments on multiple benchmark datasets demonstrate the effectiveness of our approach over
state-of-the-art methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/earth-observation|Earth Observation]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3250 - Spatial-Spectral Residuals Informed Diffusion Neural Operator for Pan-sharpening]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Jiahan, Ran, Ran, Hou, Junming, Chen, Zihao, Cong, Xiaofeng, Li, Junling, Deng, Liang-Jian

