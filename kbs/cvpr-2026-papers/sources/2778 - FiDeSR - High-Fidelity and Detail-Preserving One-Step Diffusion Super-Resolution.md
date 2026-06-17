---
doc_type: source
venue: CVPR 2026
paper_index: 2778
---

# 2778. FiDeSR: High-Fidelity and Detail-Preserving One-Step Diffusion Super-Resolution

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_FiDeSR_High-Fidelity_and_Detail-Preserving_One-Step_Diffusion_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_FiDeSR_High-Fidelity_and_Detail-Preserving_One-Step_Diffusion_Super-Resolution_CVPR_2026_paper.pdf
- Authors: Kim, Aro, Jang, Myeongjin, Moon, Chaewon, Shin, Youngjin, Jeong, Jinwoo, Park, Sang-hyo
- Local PDF: not downloaded

## Linked summary

- [[summaries/2778 - FiDeSR - High-Fidelity and Detail-Preserving One-Step Diffusion Super-Resolution]]

## Concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Abstract

Diffusion-based approaches have recently driven remarkable progress in real-world image
super-resolution (SR). However, existing methods still struggle to simultaneously preserve fine
details and ensure high-fidelity reconstruction, often resulting in suboptimal visual quality. In
this paper, we propose FiDeSR, a high-fidelity and detail-preserving one-step diffusion
super-resolution framework. During training, we introduce a detail-aware weighting strategy that
adaptively emphasizes regions where the model exhibits higher prediction errors. During inference,
low- and high-frequency adaptive enhancers further refine the reconstruction without requiring model
retraining, enabling flexible enhancement control. To further improve the reconstruction accuracy,
FiDeSR incorporates a latent residual refinement, which corrects prediction errors in the diffusion
noise and enhances fine detail recovery. FiDeSR achieves superior real-world SR performance compared
to existing diffusion-based methods, producing outputs with both high perceptual quality and
faithful content restoration. The source code will be released at: https://github.com/Ar0Kim/FiDeSR.

