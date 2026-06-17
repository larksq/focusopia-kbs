---
doc_type: short
full_text: sources/2932 - PFGNet - A Fully Convolutional Frequency-Guided Peripheral Gating Network for Efficient Spatiotemporal Predictive Learning.md
---

# 2932. PFGNet: A Fully Convolutional Frequency-Guided Peripheral Gating Network for Efficient Spatiotemporal Predictive Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** PFGNet: A Fully Convolutional Frequency-Guided Peripheral Gating Network for Efficient Spatiotemporal Predictive Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_PFGNet_A_Fully_Convolutional_Frequency-Guided_Peripheral_Gating_Network_for_Efficient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_PFGNet_A_Fully_Convolutional_Frequency-Guided_Peripheral_Gating_Network_for_Efficient_CVPR_2026_paper.pdf

## Abstract-backed summary

Spatiotemporal predictive learning (STPL) aims to forecast future frames from past observations and
is essential across a wide range of applications. Compared with recurrent or hybrid architectures,
pure convolutional models offer superior efficiency and full parallelism, yet their fixed receptive
fields limit their ability to adaptively capture spatially varying motion patterns. Inspired by
biological center-surround organization and frequency-selective signal processing, we propose
PFGNet, a fully convolutional framework that dynamically modulates receptive fields through
pixel-wise frequency-guided gating. The core Peripheral Frequency Gating (PFG) block extracts
localized spectral cues and adaptively fuses multi-scale large-kernel peripheral responses with
learnable center suppression, effectively forming spatially adaptive band-pass filters. To maintain
efficiency, all large kernels are decomposed into separable 1D convolutions (1xk followed by kx1),
reducing per-channel computational cost from O(k2) to O(2k). PFGNet enables structure-aware
spatiotemporal modeling without recurrence or attention. Experiments on Moving MNIST, TaxiBJ,
Human3.6M, and KTH show that PFGNet delivers SOTA or near-SOTA forecasting performance with
substantially fewer parameters and FLOPs. Our code is available at
https://github.com/fhjdqaq/PFGNet.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/2932 - PFGNet - A Fully Convolutional Frequency-Guided Peripheral Gating Network for Efficient Spatiotemporal Predictive Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Xinyong, Sun, Changbin, Wang, Yong, Yang, Hongyu, Wu, Yuankai

