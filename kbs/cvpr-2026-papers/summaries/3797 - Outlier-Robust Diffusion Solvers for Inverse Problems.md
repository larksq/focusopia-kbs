---
doc_type: short
full_text: sources/3797 - Outlier-Robust Diffusion Solvers for Inverse Problems.md
---

# 3797. Outlier-Robust Diffusion Solvers for Inverse Problems

**Source type:** CVPR 2026 accepted paper
**Paper title:** Outlier-Robust Diffusion Solvers for Inverse Problems
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_Outlier-Robust_Diffusion_Solvers_for_Inverse_Problems_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Outlier-Robust_Diffusion_Solvers_for_Inverse_Problems_CVPR_2026_paper.pdf

## Abstract-backed summary

Methods based on diffusion models (DMs) for solving inverse problems (IPs) have recently achieved
remarkable performance. However, DM-based methods typically struggle against outliers, which are
common in real-world measurements. In this work, to tackle IPs with outliers, we first refine the
measurement via explicit noise estimation to mitigate the effect of noise. Subsequently, we
formulate an iteratively reweighted least squares objective based on the Huber loss to address the
outliers. We propose a method utilizing gradient descent to approximately solve the corresponding
optimization problem for the robust objective. To avoid delicate tuning of the learning rate
required by the gradient descent method, we further employ the conjugate gradient method with an
efficient strategy for updating. Extensive experiments on multiple image datasets for linear and
nonlinear tasks under various conditions demonstrate that our proposed methods exhibit robustness to
outliers and outperform recent DM-based methods in most cases.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3797 - Outlier-Robust Diffusion Solvers for Inverse Problems]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Yang, Liu, Jiahua, Pang, Tongyao, Li, Wen, Liu, Zhaoqiang

