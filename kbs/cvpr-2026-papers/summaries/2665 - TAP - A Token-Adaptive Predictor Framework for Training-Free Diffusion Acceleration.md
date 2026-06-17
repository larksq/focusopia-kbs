---
doc_type: short
full_text: sources/2665 - TAP - A Token-Adaptive Predictor Framework for Training-Free Diffusion Acceleration.md
---

# 2665. TAP: A Token-Adaptive Predictor Framework for Training-Free Diffusion Acceleration

**Source type:** CVPR 2026 accepted paper
**Paper title:** TAP: A Token-Adaptive Predictor Framework for Training-Free Diffusion Acceleration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_TAP_A_Token-Adaptive_Predictor_Framework_for_Training-Free_Diffusion_Acceleration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_TAP_A_Token-Adaptive_Predictor_Framework_for_Training-Free_Diffusion_Acceleration_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models achieve strong generative performance but remain slow at inference due to the need
for repeated full-model denoising passes. We present Token-Adaptive Predictor (TAP), a
training-free, probe-driven framework that adaptively selects a predictor for each token at every
sampling step. TAP uses a single full evaluation of the model's first layer as a low-cost probe to
compute proxy losses for a compact family of candidate predictors (instantiated primarily with
Taylor expansions of varying order and horizon), then assigns each token the predictor with the
smallest proxy error. This per-token "probe-then-select" strategy exploits heterogeneous temporal
dynamics, requires no additional training, and is compatible with various predictor designs. TAP
incurs negligible overhead while enabling large speedups with little or no perceptual quality loss.
Extensive experiments across multiple diffusion architectures and generation tasks show that TAP
substantially improves the accuracy-efficiency frontier compared to fixed global predictors and
caching-only baselines.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-sampling-acceleration|Diffusion Sampling Acceleration]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/2665 - TAP - A Token-Adaptive Predictor Framework for Training-Free Diffusion Acceleration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Haowei, Huang, Tingxuan, Wang, Xing, Zhao, Tianyu, Wang, Jiexi, Chen, Weifeng, Peng, Xurui, Chen, Fangmin, Yong, Junhai, Wang, Bin

