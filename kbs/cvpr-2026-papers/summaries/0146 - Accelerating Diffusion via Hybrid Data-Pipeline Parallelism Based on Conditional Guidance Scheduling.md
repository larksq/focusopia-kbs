---
doc_type: short
full_text: sources/0146 - Accelerating Diffusion via Hybrid Data-Pipeline Parallelism Based on Conditional Guidance Scheduling.md
---

# 0146. Accelerating Diffusion via Hybrid Data-Pipeline Parallelism Based on Conditional Guidance Scheduling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Accelerating Diffusion via Hybrid Data-Pipeline Parallelism Based on Conditional Guidance Scheduling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jung_Accelerating_Diffusion_via_Hybrid_Data-Pipeline_Parallelism_Based_on_Conditional_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jung_Accelerating_Diffusion_via_Hybrid_Data-Pipeline_Parallelism_Based_on_Conditional_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have achieved remarkable progress in high-fidelity image, video, and audio
generation, yet inference remains computationally expensive. Nevertheless, current diffusion
acceleration methods based on distributed parallelism suffer from noticeable generation artifacts
and fail to achieve substantial acceleration proportional to the number of GPUs. Therefore, we
propose a hybrid parallelism framework that combines a novel data parallel strategy, condition-based
partitioning, with an optimal pipeline scheduling method, adaptive parallelism switching, to reduce
generation latency and achieve high generation quality in conditional diffusion models. The key
ideas are to (i) leverage the conditional and unconditional denoising paths as a new
data-partitioning perspective and (ii) adaptively enable optimal pipeline parallelism according to
the denoising discrepancy between these two paths. Our framework achieves 2.31xand 2.07xlatency
reductions on SDXL and SD3, respectively, using two NVIDIA RTX 3090 GPUs, while preserving image
quality. This result confirms the generality of our approach across U-Net-based diffusion models and
DiT-based flow-matching architectures. Our approach also outperforms existing methods in
acceleration under high-resolution synthesis settings. Code is available at
https://github.com/kaist-dmlab/Hybridiff.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-sampling-acceleration|Diffusion Sampling Acceleration]]
- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/0146 - Accelerating Diffusion via Hybrid Data-Pipeline Parallelism Based on Conditional Guidance Scheduling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jung, Euisoo, Kim, Byunghyun, Kim, Hyunjin, Cho, Seonghye, Lee, Jae-Gil

