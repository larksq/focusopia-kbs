---
doc_type: short
full_text: sources/0207 - Accelerating Autoregressive Video Diffusion via History-Guided Cache and Residual Correction.md
---

# 0207. Accelerating Autoregressive Video Diffusion via History-Guided Cache and Residual Correction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Accelerating Autoregressive Video Diffusion via History-Guided Cache and Residual Correction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nan_Accelerating_Autoregressive_Video_Diffusion_via_History-Guided_Cache_and_Residual_Correction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nan_Accelerating_Autoregressive_Video_Diffusion_via_History-Guided_Cache_and_Residual_Correction_CVPR_2026_paper.pdf

## Abstract-backed summary

Caching-based acceleration methods have recently driven significant progress in efficient video
generation with diffusion models. However, we identify a critical limitation when directly applying
these acceleration techniques to auto-regressive video diffusion models, which generate long videos
by sequentially synthesizing segments conditioned on historical context. In such settings, any
approximation errors introduced by acceleration tend to propagate and accumulate over time,
resulting in severe error accumulation and progressive degradation of video quality. To address this
challenge, we propose ARCache, the first training-free caching-based acceleration framework
specifically designed for auto-regressive video diffusion models. ARCache improves both the timing
and quality of caching through two key components. First, History-Guided Cache (HGC) leverages
historical information to adaptively schedule caching for each segment, enabling more accurate and
efficient cache utilization. Second, Enhanced Residual Correction (ERC) adaptively refines the
residual trajectory for subsequent segments, effectively mitigating error accumulation while
introducing minimal computational overhead. Extensive experiments on FramePack-F1, SkyReels-V2, and
auto-regressive world model Matrix-Game demonstrate that ARCache achieves state-of-the-art
acceleration and visual fidelity.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0207 - Accelerating Autoregressive Video Diffusion via History-Guided Cache and Residual Correction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nan, Kepan, Zhao, Wangbo, Zhou, Penghao, Li, Jun, Yang, Zhenheng, Yang, Jian, Tai, Ying

