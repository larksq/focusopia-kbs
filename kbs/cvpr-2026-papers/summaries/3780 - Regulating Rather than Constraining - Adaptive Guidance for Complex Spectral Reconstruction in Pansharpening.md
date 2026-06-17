---
doc_type: short
full_text: sources/3780 - Regulating Rather than Constraining - Adaptive Guidance for Complex Spectral Reconstruction in Pansharpening.md
---

# 3780. Regulating Rather than Constraining: Adaptive Guidance for Complex Spectral Reconstruction in Pansharpening

**Source type:** CVPR 2026 accepted paper
**Paper title:** Regulating Rather than Constraining: Adaptive Guidance for Complex Spectral Reconstruction in Pansharpening
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wen_Regulating_Rather_than_Constraining_Adaptive_Guidance_for_Complex_Spectral_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wen_Regulating_Rather_than_Constraining_Adaptive_Guidance_for_Complex_Spectral_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

In remote sensing pansharpening, spectrally mixed regions, where the spectral interactions among
adjacent land covers lead to highly inconsistent reconstruction patterns, remain the most
challenging areas. Due to the complex spatial distribution and heterogeneous spectral
characteristics of ground objects, existing methods relying on rigid architectures and physical
constraints struggle to learn generalized reconstruction patterns from limited spectral mixing
samples, resulting in unstable generalization. To address this limitation, we propose an
architecture-agnostic regularization-guided mechanism that adaptively directs the model to focus on
learning reliable reconstruction priors for challenging regions. Specifically, we introduce a simple
data-level transformation, MixShuffle, which performs random convex combinations across spatial
positions and spectral channels to generate training data with richer spatial structures and
stronger spectral mixing. In parallel, we propose a hierarchical attention weighting mechanism, a
loss-level gradient reallocation strategy at the sample, channel, and pixel levels, enabling the
model to emphasize structurally complex regions. Extensive experiments on multiple benchmark
datasets (WV3, GF2, QB) and across various network architectures demonstrate the strong generality
and effectiveness of the proposed strategies, achieving state-of-the-art performance when integrated
into DANet. Our code is available at https://github.com/Geo-Tell/DANet.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/earth-observation|Earth Observation]]
- [[concepts/remote-sensing|Remote Sensing]]

## Source note

- [[sources/3780 - Regulating Rather than Constraining - Adaptive Guidance for Complex Spectral Reconstruction in Pansharpening]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wen, Zhuwei, Xia, Zimin, Chen, He, Yue, Linwei, Zheng, Xianwei

