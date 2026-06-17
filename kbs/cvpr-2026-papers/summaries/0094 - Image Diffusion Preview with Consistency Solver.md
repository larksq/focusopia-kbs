---
doc_type: short
full_text: sources/0094 - Image Diffusion Preview with Consistency Solver.md
---

# 0094. Image Diffusion Preview with Consistency Solver

**Source type:** CVPR 2026 accepted paper
**Paper title:** Image Diffusion Preview with Consistency Solver
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Image_Diffusion_Preview_with_Consistency_Solver_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Image_Diffusion_Preview_with_Consistency_Solver_CVPR_2026_paper.pdf

## Abstract-backed summary

The slow inference process of image diffusion models significantly degrades interactive user
experiences. To address this, we introduce Diffusion Preview, a novel paradigm employing rapid,
low-step sampling to generate preliminary outputs for user evaluation, deferring full-step
refinement until the preview is deemed satisfactory. Existing acceleration methods, including
training-free solvers and post-training distillation, struggle to deliver high-quality previews or
ensure consistency between previews and final outputs. In this paper, we propose ConsistencySolver
derived from general linear multistep methods, a lightweight, trainable high-order solver optimized
via Reinforcement Learning, that enhances preview quality and consistency.Experimental results
demonstrate that ConsistencySolver significantly improves generation quality in low-step scenarios,
making it ideal for efficient preview-and-refine workflows. Notably, it achieves FID scores on-par
with Multistep DPM-Solver using 47% fewer steps, while outperforming distillation baselines.
Furthermore, user studies indicate our approach reduces overall user interaction time by nearly 50%
while maintaining generation quality.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0094 - Image Diffusion Preview with Consistency Solver]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Fu-Yun, Zhou, Hao, Yuan, Liangzhe, Woo, Sanghyun, Gong, Boqing, Han, Bohyung, Yang, Ming-Hsuan, Zhang, Han, Zhu, Yukun, Liu, Ting, Zhao, Long

