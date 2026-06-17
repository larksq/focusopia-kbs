---
doc_type: short
full_text: sources/2957 - Sampling-Aware Quantization for Diffusion Models.md
---

# 2957. Sampling-Aware Quantization for Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sampling-Aware Quantization for Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Sampling-Aware_Quantization_for_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Sampling-Aware_Quantization_for_Diffusion_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have recently emerged as the dominant approach in visual generation tasks. However,
the lengthy denoising chains and the computationally intensive noise estimation networks hinder
their applicability in low-latency and resource-limited environments. Previous research has
endeavored to address these limitations in a decoupled manner, utilizing either advanced samplers or
efficient model quantization techniques. In this study, we uncover that quantization-induced noise
disrupts directional estimation at each sampling step, further distorting the precise directional
estimations of higher-order samplers when solving the sampling equations through discretized
numerical methods, thereby altering the optimal sampling trajectory. To attain dual acceleration
with high fidelity, we propose a sampling-aware quantization strategy, wherein a Mixed-Order
Trajectory Alignment technique is devised to impose a more stringent constraint on the error bounds
at each sampling step, facilitating a more linear probability flow. Extensive experiments on
sparse-step fast sampling across multiple datasets demonstrate that our approach preserves the rapid
convergence characteristics of high-speed samplers while maintaining superior generation quality.
Code is publicly available at: https://github.com/TaylorJocelyn/Sampling-aware-Quantization.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/model-quantization|Model Quantization]]

## Source note

- [[sources/2957 - Sampling-Aware Quantization for Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Qian, Song, Jie, Wan, Yuanyu, Wang, Huiqiong, Song, Mingli

