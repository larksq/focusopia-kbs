---
doc_type: short
full_text: sources/0478 - GeoRK2 - Geometry-Guided Runge-Kutta Integration for Diffusion Transformer Acceleration.md
---

# 0478. GeoRK2: Geometry-Guided Runge-Kutta Integration for Diffusion Transformer Acceleration

**Source type:** CVPR 2026 accepted paper
**Paper title:** GeoRK2: Geometry-Guided Runge-Kutta Integration for Diffusion Transformer Acceleration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_GeoRK2_Geometry-Guided_Runge-Kutta_Integration_for_Diffusion_Transformer_Acceleration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_GeoRK2_Geometry-Guided_Runge-Kutta_Integration_for_Diffusion_Transformer_Acceleration_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion transformer models deliver state-of-the-art image synthesis quality but suffer from
prohibitively slow iterative sampling. Although reducing sampling steps accelerates inference,
aggressive step schedules often distort intermediate features and degrade sample fidelity. We
present GeoRK2, a training-free framework that bridges numerical analysis and information geometry.
GeoRK2 couples a second-order Runge-Kutta (RK2) integrator with a curvature-aware geometric flow
derived from the model's noise predictions, promoting stable feature evolution under manifold-aware
integration. By leveraging an empirical feature covariance-induced metric estimated from activation
covariances to capture intrinsic feature geometry, GeoRK2 constrains error propagation under
large-step integration while preserving structural fidelity. As a fully plug-and-play method, GeoRK2
requires no retraining and is compatible with mainstream pre-trained diffusion transformers.
Comprehensive experiments on image generation and text-to-video generation tasks across
representative diffusion backbones (e.g., DiT-XL, HunyuanVideo, and FLUX.1-dev) demonstrate that
GeoRK2 achieves 4-5x faster inference than baseline frameworks with only marginal perceptual
differences (DFID 0.81), confirming its effectiveness and generality.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]

## Source note

- [[sources/0478 - GeoRK2 - Geometry-Guided Runge-Kutta Integration for Diffusion Transformer Acceleration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Chaoqun, Fu, Zongjing, Chang, Powei, Zhang, Jinpeng, Xiang, Jianxiang, Gao, Yukang, Wang, Chenyu

