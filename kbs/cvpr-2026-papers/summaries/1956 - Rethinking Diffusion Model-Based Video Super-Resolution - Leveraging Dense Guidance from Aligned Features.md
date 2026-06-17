---
doc_type: short
full_text: sources/1956 - Rethinking Diffusion Model-Based Video Super-Resolution - Leveraging Dense Guidance from Aligned Features.md
---

# 1956. Rethinking Diffusion Model-Based Video Super-Resolution: Leveraging Dense Guidance from Aligned Features

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Diffusion Model-Based Video Super-Resolution: Leveraging Dense Guidance from Aligned Features
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Rethinking_Diffusion_Model-Based_Video_Super-Resolution_Leveraging_Dense_Guidance_from_Aligned_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Rethinking_Diffusion_Model-Based_Video_Super-Resolution_Leveraging_Dense_Guidance_from_Aligned_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion model (DM) based Video Super-Resolution (VSR) approaches achieve impressive perceptual
quality. Diffusion model (DM) based Video Super-Resolution (VSR) approaches achieve impressive
perceptual quality. However, existing DM-based VSR methods over-prioritize perceptual synthesis
while neglecting fidelity gains from accurate alignment and sufficient compensation. In this paper,
within the DM-based VSR pipeline, we revisit the role of alignment and compensation between adjacent
video frames and reveal two crucial observations: (a) the feature domain is better suited than the
pixel domain for information compensation due to its stronger spatial and temporal correlations, and
(b) warping at an upscaled resolution better preserves high-frequency information, but this benefit
is not necessarily monotonic. Therefore, we propose a novel Densely Guided diffusion model with
Aligned Features for Video Super-Resolution (DGAF-VSR), with an Optical Guided Warping Module (OGWM)
to maintain high-frequency details in the aligned features and a Feature-wise Temporal Condition
Module (FTCM) to deliver dense guidance in the feature domain. Extensive experiments on synthetic
and real-world datasets demonstrate that DGAF-VSR surpasses state-of-the-art methods in key aspects
of VSR, including perceptual quality (35.82% DISTS reduction), fidelity (0.20 dB PSNR gain), and
temporal consistency (30.37% tLPIPS reduction).

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1956 - Rethinking Diffusion Model-Based Video Super-Resolution - Leveraging Dense Guidance from Aligned Features]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Jingyi, Zheng, Meisong, Chen, Ying, Qiao, Minglang, Deng, Xin, Xu, Mai

