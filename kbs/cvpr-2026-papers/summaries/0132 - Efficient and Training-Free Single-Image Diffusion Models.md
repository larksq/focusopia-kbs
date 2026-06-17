---
doc_type: short
full_text: sources/0132 - Efficient and Training-Free Single-Image Diffusion Models.md
---

# 0132. Efficient and Training-Free Single-Image Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient and Training-Free Single-Image Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_Efficient_and_Training-Free_Single-Image_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_Efficient_and_Training-Free_Single-Image_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

We consider the problem of generating images whose internal structure - defined by the distribution
of patches across multiple scales---matches that of a single reference image. Recent approaches
address this problem by training a diffusion model on a single image. But even in this setting,
training is computationally expensive and requires hours of optimization. Instead, we model the
image using a dataset of its patches at different scales. As this dataset is finite and the
dimensionality of its patches is small, the score function for a noisy patch can be computed
tractably using an optimal, closed-form denoiser, eliminating the need for neural network training.
We integrate this patch-based denoiser into an efficient, training-free image diffusion model, and
we describe how our method connects to classical patch-based image restoration techniques. Our
approach achieves state-of-the-art generation quality and diversity compared to trained single-image
diffusion models, and we demonstrate applications, including unconditional image generation,
text-guided stylization, image symmetrization, and retargeting. Further, we show that our approach
is compatible with latent space diffusion, and we show multiple additional acceleration techniques
to achieve megapixel single-image generation in one second, and gigapixel generation in minutes.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0132 - Efficient and Training-Free Single-Image Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qiu, Haojun, Kutulakos, Kiriakos N., Lindell, David B.

