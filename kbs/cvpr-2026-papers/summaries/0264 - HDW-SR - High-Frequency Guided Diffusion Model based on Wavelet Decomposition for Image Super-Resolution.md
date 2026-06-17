---
doc_type: short
full_text: sources/0264 - HDW-SR - High-Frequency Guided Diffusion Model based on Wavelet Decomposition for Image Super-Resolution.md
---

# 0264. HDW-SR: High-Frequency Guided Diffusion Model based on Wavelet Decomposition for Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** HDW-SR: High-Frequency Guided Diffusion Model based on Wavelet Decomposition for Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_HDW-SR_High-Frequency_Guided_Diffusion_Model_based_on_Wavelet_Decomposition_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_HDW-SR_High-Frequency_Guided_Diffusion_Model_based_on_Wavelet_Decomposition_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based methods have shown great promise in single image super-resolution (SISR); however,
existing approaches often produce blurred fine details due to insufficient guidance in the
high-frequency domain. To address this issue, we propose a High-Frequency Guided Diffusion Network
based on Wavelet Decomposition (HDW-SR), which replaces the conventional U-Net backbone in diffusion
frameworks. Specifically, we perform diffusion only on the residual map, allowing the network to
focus more effectively on high-frequency information restoration. We then introduce wavelet-based
downsampling in place of standard CNN downsampling to achieve multi-scale frequency decomposition,
enabling sparse cross-attention between the high-frequency subbands of the pre-super-resolved image
and the low-frequency subbands of the diffused image for explicit high-frequency guidance. Moreover,
a Dynamic Thresholding Block (DTB) is designed to refine high-frequency selection during the sparse
attention process. During upsampling, the invertibility of the wavelet transform ensures low-loss
feature reconstruction. Experiments on both synthetic and real-world datasets demonstrate that
HDW-SR achieves competitive super-resolution performance, excelling particularly in recovering
fine-grained image details. Code is available at https://github.com/Baty2023/HDW-SR.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0264 - HDW-SR - High-Frequency Guided Diffusion Model based on Wavelet Decomposition for Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Chao, Zhang, Boqian, Xu, Jinghao, Jiang, Guang

