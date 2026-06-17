---
doc_type: short
full_text: sources/3289 - LS-ViT - Least-Squares Hessian Based Block Reconstruction for Low-Bit Post-Training Quantization of Vision Transformers.md
---

# 3289. LS-ViT: Least-Squares Hessian Based Block Reconstruction for Low-Bit Post-Training Quantization of Vision Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** LS-ViT: Least-Squares Hessian Based Block Reconstruction for Low-Bit Post-Training Quantization of Vision Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hwang_LS-ViT_Least-Squares_Hessian_Based_Block_Reconstruction_for_Low-Bit_Post-Training_Quantization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hwang_LS-ViT_Least-Squares_Hessian_Based_Block_Reconstruction_for_Low-Bit_Post-Training_Quantization_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Transformers (ViTs) have achieved state-of-the-art results across various vision tasks. To
enable a practical deployment of ViTs on modern hardware systems, post-training quantization (PTQ)
has been actively studied in recent years. In particular, Hessian-based block reconstruction
approaches have demonstrated promising results in quantizing ViT models to ultra-low bitwidths
(e.g., 4-bit). However, finding a representative approximate Hessian, a fundamental step in recent
approaches such as APHQ-ViT and FIMA-Q, remains underexplored in terms of the quantization-induced
error and estimation cost. To address these shortcomings, we first reveal that the sample
independence assumption used in recent works, which ignores the covariance term, can lead to a
significant approximation error, especially for sub-four-bits. Inspired by least-squares regression,
we propose LS-ViT, a block reconstruction framework that effectively estimates a representative
Hessian by explicitly minimizing this approximation error across all samples. Extensive experiments
with various ViT models across different vision tasks demonstrate that LS-ViT achieves new
state-of-the-art performance. In addition, LS-ViT reduces quantization time compared to prior work,
enabling a practical, plug-and-play, quantization-aware deployment for ViTs. The source code is
available.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/post-training-quantization|Post-Training Quantization]]

## Source note

- [[sources/3289 - LS-ViT - Least-Squares Hessian Based Block Reconstruction for Low-Bit Post-Training Quantization of Vision Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hwang, Hyunha, Nguyen, Xuan Truong, Lee, Hyuk-Jae

