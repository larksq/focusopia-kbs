---
doc_type: short
full_text: sources/2433 - TM-BSN - Triangular-Masked Blind-Spot Network for Real-World Self-Supervised Image Denoising.md
---

# 2433. TM-BSN: Triangular-Masked Blind-Spot Network for Real-World Self-Supervised Image Denoising

**Source type:** CVPR 2026 accepted paper
**Paper title:** TM-BSN: Triangular-Masked Blind-Spot Network for Real-World Self-Supervised Image Denoising
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_TM-BSN_Triangular-Masked_Blind-Spot_Network_for_Real-World_Self-Supervised_Image_Denoising_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_TM-BSN_Triangular-Masked_Blind-Spot_Network_for_Real-World_Self-Supervised_Image_Denoising_CVPR_2026_paper.pdf

## Abstract-backed summary

Blind-spot networks (BSNs) enable self-supervised image denoising by preventing access to the target
pixel, allowing clean signal estimation without ground-truth supervision. However, this approach
assumes pixel-wise noise independence, which is violated in real-world sRGB images due to spatially
correlated noise from the camera's image signal processing (ISP) pipeline. While several methods
employ downsampling to decorrelate noise, they alter noise statistics and limit the network's
ability to utilize full contextual information. In this paper, we propose the Triangular-Masked
Blind-Spot Network (TM-BSN), a novel blind-spot architecture that accurately models the spatial
correlation of real sRGB noise. This correlation originates from demosaicing, where each pixel is
reconstructed from neighboring samples with spatially decaying weights, resulting in a
diamond-shaped pattern. To align the receptive field with this geometry, we introduce a
triangular-masked convolution that restricts the kernel to its upper-triangular region, creating a
diamond-shaped blind spot at the original resolution. This design excludes correlated pixels while
fully leveraging uncorrelated context, eliminating the need for downsampling or post-processing.
Furthermore, we use knowledge distillation to transfer complementary knowledge from multiple
blind-spot predictions into a lightweight U-Net, improving both accuracy and efficiency. Extensive
experiments on real-world benchmarks demonstrate that our method achieves state-of-the-art
performance, significantly outperforming existing self-supervised approaches. Our code is available
at https://github.com/parkjun210/TM-BSN.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/2433 - TM-BSN - Triangular-Masked Blind-Spot Network for Real-World Self-Supervised Image Denoising]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Junyoung, Oh, Youngjin, Cho, Nam Ik

