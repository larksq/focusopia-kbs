---
doc_type: short
full_text: sources/2778 - FiDeSR - High-Fidelity and Detail-Preserving One-Step Diffusion Super-Resolution.md
---

# 2778. FiDeSR: High-Fidelity and Detail-Preserving One-Step Diffusion Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** FiDeSR: High-Fidelity and Detail-Preserving One-Step Diffusion Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_FiDeSR_High-Fidelity_and_Detail-Preserving_One-Step_Diffusion_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_FiDeSR_High-Fidelity_and_Detail-Preserving_One-Step_Diffusion_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/2778 - FiDeSR - High-Fidelity and Detail-Preserving One-Step Diffusion Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Aro, Jang, Myeongjin, Moon, Chaewon, Shin, Youngjin, Jeong, Jinwoo, Park, Sang-hyo

