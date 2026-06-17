---
doc_type: short
full_text: sources/1171 - IFCSR - Inference-Free Fidelity-Realism Control for One-Step Diffusion-based Real-World Image Super-Resolution.md
---

# 1171. IFCSR: Inference-Free Fidelity-Realism Control for One-Step Diffusion-based Real-World Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** IFCSR: Inference-Free Fidelity-Realism Control for One-Step Diffusion-based Real-World Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Back_IFCSR_Inference-Free_Fidelity-Realism_Control_for_One-Step_Diffusion-based_Real-World_Image_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Back_IFCSR_Inference-Free_Fidelity-Realism_Control_for_One-Step_Diffusion-based_Real-World_Image_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have recently achieved remarkable success in real-world image super-resolution
(ISR), typically balancing a trade-off between fidelity (i.e., similarity to HR images) and realism
(i.e., perceptual naturalness). To better account for subjective preferences in image quality,
controllable diffusion-based methods have been explored, allowing personalized adjustment of this
trade-off via tunable parameters. While existing controllable methods have shown effective control,
they typically operate in the latent space and require repeated network inference during adjustment,
eventually limiting their practicality. In this paper, we propose IFCSR, a simple yet practical
approach for one-step diffusion-based real-world ISR that enables inference-free control between
fidelity and realism. The key idea is to design a controllable model that adjusts the
fidelity-realism trade-off in the image space, rather than in the latent space. Such an image-space
control allows users to seamlessly adjust the trade-off without extra inference after an initial
inference of fidelity- and realism-specific images. We further introduce a two-stage training scheme
and specialized losses that encourage the controllable space to span a broad spectrum of fidelity
and realism. Our method achieves quality competitive with state-of-the-art models while providing a
practical advantage through inference-free control.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/1171 - IFCSR - Inference-Free Fidelity-Realism Control for One-Step Diffusion-based Real-World Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Back, Jonghee, Kim, Jongju, Kim, Jeong-Uk, Kim, Eunjin, Jeon, Minyong

