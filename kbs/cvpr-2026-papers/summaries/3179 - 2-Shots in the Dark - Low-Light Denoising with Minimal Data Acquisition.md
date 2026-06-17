---
doc_type: short
full_text: sources/3179 - 2-Shots in the Dark - Low-Light Denoising with Minimal Data Acquisition.md
---

# 3179. 2-Shots in the Dark: Low-Light Denoising with Minimal Data Acquisition

**Source type:** CVPR 2026 accepted paper
**Paper title:** 2-Shots in the Dark: Low-Light Denoising with Minimal Data Acquisition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_2-Shots_in_the_Dark_Low-Light_Denoising_with_Minimal_Data_Acquisition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_2-Shots_in_the_Dark_Low-Light_Denoising_with_Minimal_Data_Acquisition_CVPR_2026_paper.pdf

## Abstract-backed summary

Raw images taken in low-light conditions are very noisy due to low photon count and sensor noise.
Learning-based denoisers have the potential to reconstruct high-quality images. For training,
however, these denoisers require large paired datasets of clean and noisy images, which are
difficult to collect. Noise synthesis is an alternative to large-scale data acquisition: given a
clean image, we can synthesize a realistic noisy counterpart. In this work, we propose a general and
practical noise synthesis method that requires only one single noisy image and one single dark frame
per ISO setting. We represent signal-dependent noise with a Poisson distribution and introduce a
Fourier-domain spectral sampling algorithm to accurately model signal-independent noise. The latter
generates diverse noise realizations that maintain the spatial and statistical properties of real
sensor noise. As opposed to concurrent approaches, our method neither relies on simplified
parametric models nor on large sets of clean-noisy image pairs. It is accurate and practical.
Moreover, our synthesis method leads to state-of-the-art performances on multiple low-light
denoising benchmarks.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Source note

- [[sources/3179 - 2-Shots in the Dark - Low-Light Denoising with Minimal Data Acquisition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Liying, Achddou, Raphael, Süsstrunk, Sabine

