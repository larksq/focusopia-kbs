---
doc_type: short
full_text: sources/2147 - ExpoCM - Exposure-Aware One-Step Generative Single-Image HDR Reconstruction.md
---

# 2147. ExpoCM: Exposure-Aware One-Step Generative Single-Image HDR Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** ExpoCM: Exposure-Aware One-Step Generative Single-Image HDR Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ExpoCM_Exposure-Aware_One-Step_Generative_Single-Image_HDR_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_ExpoCM_Exposure-Aware_One-Step_Generative_Single-Image_HDR_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Single-image HDR reconstruction aims to recover high dynamic range radiance from a single low
dynamic range (LDR) input, but remains highly ill-posed due to detail saturation in over-exposed
regions and noise amplification in under-exposed areas. While recent diffusion-based approaches
offer powerful generative priors, they often overlook the exposure-dependent nature of the
degradation and incur substantial computational costs from iterative sampling. To address these
challenges, we propose ExpoCM, a novel one-step generative HDR reconstruction framework that
reformulates HDR reconstruction as a Probability Flow ODE (PF-ODE) and constructs exposure-aware
consistency trajectories via exposure-dependent perturbations. Specifically, a soft exposure mask is
first constructed to separate the LDR image into over-, under-, and well-exposed regions. Based on
this partition, region-conditioned consistency trajectories are designed to hallucinate saturated
details, suppress noise in dark regions, and preserve reliable structures within a single,
distillation-free inference step. To further enhance perceptual quality, we introduce an
Exposure-guided Luminance-Chromaticity Loss in the CIE \text L ^*\text a ^*\text b ^* space, which
assigns exposure-aware weights to luminance and chromaticity components, effectively mitigating
brightness bias and color drift. Extensive experiments on the HDR-REAL, HDR-EYE, and AIM2025
benchmarks demonstrate that ExpoCM achieves state-of-the-art fidelity and perceptual accuracy, while
enabling over 400xand 20xfaster inference compared to DDPM (1000 steps) and DDIM (50 steps),
respectively. Code is available at https://github.com/AoyuLiu01/ExpoCM.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/2147 - ExpoCM - Exposure-Aware One-Step Generative Single-Image HDR Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Aoyu, Liu, Zhen, Wang, Ziyi, Chen, Dian, Zeng, Bing, Liu, Shuaicheng

