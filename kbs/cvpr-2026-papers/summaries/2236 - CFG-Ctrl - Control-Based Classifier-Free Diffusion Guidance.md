---
doc_type: short
full_text: sources/2236 - CFG-Ctrl - Control-Based Classifier-Free Diffusion Guidance.md
---

# 2236. CFG-Ctrl: Control-Based Classifier-Free Diffusion Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** CFG-Ctrl: Control-Based Classifier-Free Diffusion Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_CFG-Ctrl_Control-Based_Classifier-Free_Diffusion_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_CFG-Ctrl_Control-Based_Classifier-Free_Diffusion_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Classifier-Free Guidance (CFG) has emerged as a central approach for enhancing semantic alignment in
flow-based diffusion models. In this paper, we explore a unified framework called **CFG-Ctrl**,
which reinterprets CFG as a control applied to the first-order continuous-time generative flow,
using the conditional-unconditional discrepancy as an error signal to adjust the velocity field.
From this perspective, we summarize vanilla CFG as a proportional controller (P-control) with fixed
gain, and typical follow-up variants develop extended control-law designs derived from it. However,
existing methods mainly rely on linear control, inherently leading to instability, overshooting, and
degraded semantic fidelity especially on large guidance scales. To address this, we introduce
Sliding Mode Control CFG (**SMC-CFG**), which enforces the generative flow toward a rapidly
convergent sliding manifold. Specifically, we define an exponential sliding mode surface over the
semantic prediction error and introduce a switching control term to establish nonlinear
feedback-guided correction. Moreover, we provide a Lyapunov stability analysis to theoretically
support finite-time convergence. Experiments across text-to-image generation models including Stable
Diffusion 3.5, Flux, and Qwen-Image demonstrate that SMC-CFG outperforms standard CFG in semantic
alignment and enhances robustness across a wide range of guidance scales.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2236 - CFG-Ctrl - Control-Based Classifier-Free Diffusion Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Hanyang, Liu, Yiyang, Chi, Jiawei, Liu, Fangfu, Xue, Ran, Duan, Yueqi

