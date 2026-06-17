---
doc_type: short
full_text: sources/0275 - Self-Diffusion Driven Blind Imaging.md
---

# 0275. Self-Diffusion Driven Blind Imaging

**Source type:** CVPR 2026 accepted paper
**Paper title:** Self-Diffusion Driven Blind Imaging
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Self-Diffusion_Driven_Blind_Imaging_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Self-Diffusion_Driven_Blind_Imaging_CVPR_2026_paper.pdf

## Abstract-backed summary

Optical imaging systems are inherently imperfect due to diffraction limits, lens manufacturing
tolerances, assembly misalignment, and other physical constraints. In addition, unavoidable camera
shake and object motion further introduce non-ideal degradations during acquisition. These
aberrations and motion-induced variations are typically unknown, difficult to measure, and costly to
model or calibrate in practice. Blind inverse problems offer a promising direction by jointly
estimating both the latent image and the unknown degradation kernel. However, existing approaches
often suffer from convergence instability, limited prior expressiveness, and sensitivity to
hyperparameters. Inspired by recent advances in self-diffusion, we propose DeblurSDI, a zero-shot,
self-supervised blind imaging framework that requires no pre-training. DeblurSDI formulates blind
image recovery as an iterative reverse self-diffusion process that begins from pure noise and
progressively refines both the sharp image and the blur kernel. Extensive experiments on combined
optical aberrations and motion blur demonstrate that DeblurSDI consistently outperforms other
methods by a substantial margin.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0275 - Self-Diffusion Driven Blind Imaging]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Yanlong, Luo, Guanxiong

