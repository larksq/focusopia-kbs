---
doc_type: short
full_text: sources/3986 - UCAN - Unified Convolutional Attention Network for Expansive Receptive Fields in Lightweight Super-Resolution.md
---

# 3986. UCAN: Unified Convolutional Attention Network for Expansive Receptive Fields in Lightweight Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** UCAN: Unified Convolutional Attention Network for Expansive Receptive Fields in Lightweight Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_UCAN_Unified_Convolutional_Attention_Network_for_Expansive_Receptive_Fields_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_UCAN_Unified_Convolutional_Attention_Network_for_Expansive_Receptive_Fields_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Hybrid CNN-Transformer architectures achieve strong results in image super-resolution, but scaling
attention windows or convolution kernels significantly increases computational cost, limiting
deployment on resource-constrained devices. We present UCAN, a lightweight network that unifies
convolution and attention to expand the effective receptive field efficiently. UCAN combines
window-based spatial attention with a Hedgehog Attention mechanism to model both local texture and
long-range dependencies, and introduces a distillation-based large-kernel module to preserve
high-frequency structure without heavy computation. In addition, we employ cross-layer parameter
sharing to further reduce complexity. On Manga109 (4x), UCAN-L achieves 31.63 dB PSNR with only
48.4G MACs, surpassing recent lightweight models. On BSDS100, UCAN attains 27.79 dB, outperforming
methods with significantly larger models. Extensive experiments show that UCAN achieves a superior
trade-off between accuracy, efficiency, and scalability, making it well-suited for practical
high-resolution image restoration.

## Key concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/3986 - UCAN - Unified Convolutional Attention Network for Expansive Receptive Fields in Lightweight Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Cao Thien, Trang, Phan Thi Thu, Duc, Do Nghiem, Anh, Ho Ngoc, Zhuang, Hanyang, Dung, Nguyen Duc

