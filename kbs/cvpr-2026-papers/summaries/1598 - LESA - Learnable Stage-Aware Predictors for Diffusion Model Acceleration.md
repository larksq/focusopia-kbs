---
doc_type: short
full_text: sources/1598 - LESA - Learnable Stage-Aware Predictors for Diffusion Model Acceleration.md
---

# 1598. LESA: Learnable Stage-Aware Predictors for Diffusion Model Acceleration

**Source type:** CVPR 2026 accepted paper
**Paper title:** LESA: Learnable Stage-Aware Predictors for Diffusion Model Acceleration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_LESA_Learnable_Stage-Aware_Predictors_for_Diffusion_Model_Acceleration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_LESA_Learnable_Stage-Aware_Predictors_for_Diffusion_Model_Acceleration_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models have achieved remarkable success in image and video generation tasks. However, the
high computational demands of Diffusion Transformers (DiTs) pose a significant challenge to their
practical deployment. While feature caching is a promising acceleration strategy, existing methods
based on simple reusing or training-free forecasting struggle to adapt to the complex,
stage-dependent dynamics of the diffusion process, often resulting in quality degradation and
failing to maintain consistency with the standard denoising process. To address this, we propose a
LEarnable Stage-Aware (LESA) predictor framework based on two-stage training. Our approach leverages
a Kolmogorov-Arnold Network (KAN) to accurately learn temporal feature mappings from data. We
further introduce a multi-stage, multi-expert architecture that assigns specialized predictors to
different noise-level stages, enabling more precise and robust feature forecasting. Extensive
experiments show our method achieves significant acceleration while maintaining high-fidelity
generation. Experiments demonstrate 5.00xacceleration on FLUX.1-dev with minimal quality degradation
(1.0% drop), 6.25xspeedup on Qwen-Image with a 20.2% quality improvement over the previous SOTA
(TaylorSeer), and 5.00xacceleration on HunyuanVideo with a 24.7% PSNR improvement over TaylorSeer.
State-of-the-art performance on both text-to-image and text-to-video synthesis validates the
effectiveness and generalization capability of our training-based framework across different models.
Our code is included in the supplementary materials and will be released on GitHub.

## Key concepts

- [[concepts/diffusion-model-acceleration|Diffusion Model Acceleration]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1598 - LESA - Learnable Stage-Aware Predictors for Diffusion Model Acceleration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Peiliang, Liu, Jiacheng, Xu, Haowen, Wang, Xinyu, Zou, Chang, Zhang, Linfeng

