---
doc_type: short
full_text: sources/3540 - TUDSR - Twice Upsampling-Diffusion for Higher Super-Resolution.md
---

# 3540. TUDSR: Twice Upsampling-Diffusion for Higher Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** TUDSR: Twice Upsampling-Diffusion for Higher Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_TUDSR_Twice_Upsampling-Diffusion_for_Higher_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_TUDSR_Twice_Upsampling-Diffusion_for_Higher_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based generative models have achieved remarkable success in real-world image
super-resolution (SR). With tiled diffusion techniques, these models can produce high-resolution
images that exceed their native-supported resolution. However, the quality of such high-resolution
(e.g 2048^2) outputs often remains extremely poor, primarily due to two factors we consider: the
image upsampling ratio (e.g x8) exceeding the model's native-supported upsampling ratio (e.g x4),
and the model's native-supported resolution. In practice, training a native high-resolution model
requires larger architectures, which incur significant computational overhead and GPU memory costs,
making it hard on limited-resource equipment. Thus, we present TUDSR, a Twice Upsampling-Diffusion
framework for higher SR. The TUDSR framework mainly consists of two stages: the first involves
training at R-resolution, and the second introduces a looped chunk-based training strategy at
NR-resolution. Each stage adapts a one-step GAN architecture comprising a generator and a
discriminator. Based on SD2.1-base, we develop TUDSR-S, which achieves state-of-the-art performance
across multiple benchmarks. Extensive experiments further demonstrate that TUDSR-S generates
high-quality images at the resolutions of 1024^2 and even 2048^2, significantly outperforming
existing approaches. Code is available at https://github.com/wuer5/TUDSR.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3540 - TUDSR - Twice Upsampling-Diffusion for Higher Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Zhiqiang, Dong, Yitong, Wei, Xian

