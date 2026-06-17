---
doc_type: short
full_text: sources/0510 - Denoising, Fast and Slow - Difficulty-Aware Adaptive Sampling for Image Generation.md
---

# 0510. Denoising, Fast and Slow: Difficulty-Aware Adaptive Sampling for Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Denoising, Fast and Slow: Difficulty-Aware Adaptive Sampling for Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Schusterbauer_Denoising_Fast_and_Slow_Difficulty-Aware_Adaptive_Sampling_for_Image_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Schusterbauer_Denoising_Fast_and_Slow_Difficulty-Aware_Adaptive_Sampling_for_Image_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion- and flow-based models usually allocate compute uniformly across space, updating all
patches with the same timestep and number of function evaluations. While convenient, this ignores
the heterogeneity of natural images: some regions are easy to denoise, whereas others benefit from
more refinement or additional context. Motivated by this, we explore patch-level noise scales for
image synthesis. We find that naively varying timesteps across image tokens performs poorly, as it
exposes the model to overly informative training states that do not occur at inference. We therefore
introduce a timestep sampler that explicitly controls the maximum patch-level information available
during training, and show that moving from global to patch-level timesteps already improves image
generation over standard baselines. By further augmenting the model with a lightweight per-patch
difficulty head, we enable adaptive samplers that allocate compute dynamically where it is most
needed. Combined with noise levels varying over both space and diffusion time, this yields Patch
Forcing (PF), a framework that advances easier regions earlier so they can provide context for
harder ones. PF achieves superior results on class-conditional ImageNet, remains orthogonal to
representation alignment and guidance methods, and scales to text-to-image synthesis. Our results
suggest that patch-level denoising schedules provide a promising foundation for adaptive image
generation.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0510 - Denoising, Fast and Slow - Difficulty-Aware Adaptive Sampling for Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Schusterbauer, Johannes, Gui, Ming, Li, Yusong, Ma, Pingchuan, Krause, Felix, Ommer, Björn

