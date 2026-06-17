---
doc_type: short
full_text: sources/3247 - Differentiable Vector Quantization for Rate-Distortion Optimization of Generative Image Compression.md
---

# 3247. Differentiable Vector Quantization for Rate-Distortion Optimization of Generative Image Compression

**Source type:** CVPR 2026 accepted paper
**Paper title:** Differentiable Vector Quantization for Rate-Distortion Optimization of Generative Image Compression
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Differentiable_Vector_Quantization_for_Rate-Distortion_Optimization_of_Generative_Image_Compression_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Differentiable_Vector_Quantization_for_Rate-Distortion_Optimization_of_Generative_Image_Compression_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid growth of visual data under stringent storage and bandwidth constraints makes extremely
low-bitrate image compression increasingly important. While Vector Quantization (VQ) offers strong
structural fidelity, existing methods lack a principled mechanism for joint rate-distortion (RD)
optimization due to the disconnect between representation learning and entropy modeling. We propose
RDVQ, a unified framework that enables end-to-end RD optimization for VQ-based compression via a
differentiable relaxation of the codebook distribution, allowing the entropy loss to directly shape
the latent prior. We further develop an autoregressive entropy model that supports accurate entropy
modeling and test-time rate control. Extensive experiments demonstrate that RDVQ achieves strong
performance at extremely low bitrates with a lightweight architecture, attaining competitive or
superior perceptual quality with significantly fewer parameters. Compared with RDEIC, RDVQ reduces
bitrate by up to 75.71% on DISTS and 37.63% on LPIPS on DIV2K-val. Beyond empirical gains, RDVQ
introduces an entropy-constrained formulation of VQ, highlighting the potential for a more unified
view of image tokenization and compression. The code is available at
https://github.com/CVL-UESTC/RDVQ.

## Key concepts

- [[concepts/image-compression|Image Compression]]
- [[concepts/learned-image-compression|Learned Image Compression]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/neural-compression|Neural Compression]]

## Source note

- [[sources/3247 - Differentiable Vector Quantization for Rate-Distortion Optimization of Generative Image Compression]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Shiyin, Long, Wei, Han, Minghao, Chen, Zhenghao, Zhu, Ce, Gu, Shuhang

