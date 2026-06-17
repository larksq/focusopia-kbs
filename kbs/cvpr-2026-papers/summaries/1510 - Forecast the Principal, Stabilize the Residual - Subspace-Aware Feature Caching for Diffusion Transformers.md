---
doc_type: short
full_text: sources/1510 - Forecast the Principal, Stabilize the Residual - Subspace-Aware Feature Caching for Diffusion Transformers.md
---

# 1510. Forecast the Principal, Stabilize the Residual: Subspace-Aware Feature Caching for Diffusion Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Forecast the Principal, Stabilize the Residual: Subspace-Aware Feature Caching for Diffusion Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Forecast_the_Principal_Stabilize_the_Residual_Subspace-Aware_Feature_Caching_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Forecast_the_Principal_Stabilize_the_Residual_Subspace-Aware_Feature_Caching_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Transformer (DiT) models have achieved unprecedented quality in image and video
generation, yet their iterative sampling process remains computationally prohibitive. To accelerate
inference, feature caching methods have emerged by reusing or forecasting intermediate
representations across timesteps. However, existing caching approaches treat all feature components
uniformly. We reveal that DiT feature spaces contain distinct principal and residual subspaces with
divergent temporal behavior: the principal subspace evolves smoothly and predictably, while the
residual subspace exhibits volatile, low-energy oscillations that resist accurate prediction.
Building on this insight, we propose SVD-Cache, a subspace-aware caching framework that decomposes
diffusion features via Singular Value Decomposition (SVD), applies exponential moving average (EMA)
prediction to the dominant low-rank components, and directly reuses the residual subspace. Extensive
experiments demonstrate that SVD-Cache achieves near-lossless across diverse models and methods,
including 5.55xspeedup on FLUX and HunyuanVideo, and compatibility with model acceleration
techniques including distillation, quantization and sparse attention. Our code is available at \href
https://github.com/BlackMaple1203/SVDCache https://github.com/BlackMaple1203/SVDCache .

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1510 - Forecast the Principal, Stabilize the Residual - Subspace-Aware Feature Caching for Diffusion Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Guantao, Zheng, Shikang, Lin, Yuqi, Zhang, Linfeng

