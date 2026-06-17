---
doc_type: short
full_text: sources/2697 - ZeroIDIR - Zero-Reference Illumination Degradation Image Restoration with Perturbed Consistency Diffusion Models.md
---

# 2697. ZeroIDIR: Zero-Reference Illumination Degradation Image Restoration with Perturbed Consistency Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** ZeroIDIR: Zero-Reference Illumination Degradation Image Restoration with Perturbed Consistency Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_ZeroIDIR_Zero-Reference_Illumination_Degradation_Image_Restoration_with_Perturbed_Consistency_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_ZeroIDIR_Zero-Reference_Illumination_Degradation_Image_Restoration_with_Perturbed_Consistency_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we propose a zero-reference diffusion-based framework, named ZeroIDIR, for
illumination degradation image restoration, which decouples the restoration process into adaptive
illumination correction and diffusion-based reconstruction while being trained solely on low-quality
degraded images. Specifically, we design an adaptive gamma correction module that performs spatially
varying exposure correction to generate illumination-corrected only representations to mitigate
exposure bias and serve as reliable inputs for subsequent diffusion processes, where a
histogram-guided illumination correction loss is introduced to regularize the corrected illumination
distribution toward that of natural scenes. Subsequently, the illumination-corrected image is
treated as an intermediate noisy state for the proposed perturbed consistency diffusion model to
reconstruct details and suppress noise. Moreover, a perturbed diffusion consistency loss is proposed
to constrain the forward diffusion trajectory of the final restored image to remain consistent with
the perturbed state, thus improving restoration fidelity and stability in the absence of
supervision. Extensive experiments on publicly available benchmarks show that the proposed method
outperforms state-of-the-art unsupervised competitors and is comparable to supervised methods while
being more generalizable to various scenes. Code is available at
https://github.com/JianghaiSCU/ZeroIDIR.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/low-light-image-enhancement|Low-Light Image Enhancement]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2697 - ZeroIDIR - Zero-Reference Illumination Degradation Image Restoration with Perturbed Consistency Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Hai, Liu, Zhen, Lei, Yinjie, Han, Songchen, Zeng, Bing, Liu, Shuaicheng

