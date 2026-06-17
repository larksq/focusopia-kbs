---
doc_type: short
full_text: sources/3971 - Diffusion-Based sRGB Real Noise Generation via Prompt-Driven Noise Representation Learning.md
---

# 3971. Diffusion-Based sRGB Real Noise Generation via Prompt-Driven Noise Representation Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diffusion-Based sRGB Real Noise Generation via Prompt-Driven Noise Representation Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ko_Diffusion-Based_sRGB_Real_Noise_Generation_via_Prompt-Driven_Noise_Representation_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ko_Diffusion-Based_sRGB_Real_Noise_Generation_via_Prompt-Driven_Noise_Representation_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Denoising in the sRGB image space is challenging due to large noise variability. Although end-to-end
methods perform well, their effectiveness in real-world scenarios is limited by the scarcity of real
noisy-clean image pairs, which are expensive and difficult to collect. To address this limitation,
several generative methods have been developed to synthesize realistic noisy images from limited
data. These approaches often rely on camera metadata during both training and testing to synthesize
real-world noise. However, the lack of metadata or inconsistencies between devices restricts their
usability. Therefore, we propose a novel framework called Prompt-Driven Noise Generation (PNG). This
model is capable of acquiring high-dimensional prompt features that capture the characteristics of
real-world input noise and creating a variety of realistic noisy images consistent with the
distribution of the input noise. By eliminating the dependency on explicit camera metadata, our
approach significantly enhances the generalizability and applicability of noise synthesis.
Comprehensive experiments reveal that our model effectively produces realistic noisy images and show
the successful application of these generated images in removing real-world noise across various
benchmark datasets.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3971 - Diffusion-Based sRGB Real Noise Generation via Prompt-Driven Noise Representation Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ko, Jaekyun, Kim, Dongjin, Lee, Soomin, Wang, Guanghui, Kim, Tae Hyun

