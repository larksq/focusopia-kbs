---
doc_type: short
full_text: sources/3320 - Taming Sampling Perturbations with Variance Expansion Loss for Latent Diffusion Models.md
---

# 3320. Taming Sampling Perturbations with Variance Expansion Loss for Latent Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Taming Sampling Perturbations with Variance Expansion Loss for Latent Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Taming_Sampling_Perturbations_with_Variance_Expansion_Loss_for_Latent_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Taming_Sampling_Perturbations_with_Variance_Expansion_Loss_for_Latent_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Latent diffusion models have emerged as the dominant framework for high-fidelity and efficient image
generation, owing to their ability to learn diffusion processes in compact latent spaces. However,
while previous research has focused primarily on reconstruction accuracy and semantic alignment of
the latent space, we observe that another critical factor, robustness to sampling perturbations,
also plays a crucial role in determining generation quality. Through empirical and theoretical
analyses, we show that the commonly used b-VAE-based tokenizers in latent diffusion models, tend to
produce overly compact latent manifolds that are highly sensitive to stochastic perturbations during
diffusion sampling, leading to visual degradation. To address this issue, we propose a simple yet
effective solution that constructs a latent space robust to sampling perturbations while maintaining
strong reconstruction fidelity. This is achieved by introducing a Variance Expansion loss that
counteracts variance collapse and leverages the adversarial interplay between reconstruction and
variance expansion to achieve an adaptive balance that preserves reconstruction accuracy while
improving robustness to stochastic sampling. Extensive experiments demonstrate that our approach
consistently enhances generation quality across different latent diffusion architectures, confirming
that robustness in latent space is a key missing ingredient for stable and faithful diffusion
sampling. Our project page: https://github.com/CVL-UESTC/VE-Loss .

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3320 - Taming Sampling Perturbations with Variance Expansion Loss for Latent Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Qifan, Zhou, Xingyu, Zhang, Jinhua, You, Weiyi, Gu, Shuhang

