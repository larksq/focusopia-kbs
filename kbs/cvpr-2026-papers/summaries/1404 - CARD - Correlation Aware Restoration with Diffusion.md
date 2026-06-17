---
doc_type: short
full_text: sources/1404 - CARD - Correlation Aware Restoration with Diffusion.md
---

# 1404. CARD: Correlation Aware Restoration with Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** CARD: Correlation Aware Restoration with Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nezakati_CARD_Correlation_Aware_Restoration_with_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nezakati_CARD_Correlation_Aware_Restoration_with_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Denoising diffusion models have achieved state-of-the-art performance in image restoration by
modeling the process as sequential denoising steps. However, most approaches assume independent and
identically distributed (i.i.d.) Gaussian noise, while real-world sensors often exhibit spatially
correlated noise due to readout mechanisms, limiting restoration quality in practice. We introduce
Correlation Aware Restoration with Diffusion (CARD), a training-free extension of DDRM that
explicitly handles correlated Gaussian noise. CARD first whitens the noisy observation, converting
the noise into an i.i.d. form. The diffusion restoration steps are then replaced with noise-whitened
updates, which inherit DDRM's closed-form sampling efficiency while enabling restoration under
correlated noise. To emphasize the importance of addressing correlated noise, we contribute CIN-D, a
novel correlated noise dataset captured across diverse illumination conditions to evaluate
restoration methods on real rolling-shutter sensor noise. This dataset fills a critical gap in the
literature for experimental evaluation with real-world correlated noise. Experiments on standard
benchmarks with synthetic correlated noise and on CIN-D demonstrate that CARD consistently
outperforms existing methods across denoising, deblurring, and super-resolution tasks.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1404 - CARD - Correlation Aware Restoration with Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nezakati, Niki, Ghosh, Arnab, Roy-Chowdhury, Amit, Saragadam, Vishwanath

