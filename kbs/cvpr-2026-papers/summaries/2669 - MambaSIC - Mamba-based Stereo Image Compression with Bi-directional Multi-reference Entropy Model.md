---
doc_type: short
full_text: sources/2669 - MambaSIC - Mamba-based Stereo Image Compression with Bi-directional Multi-reference Entropy Model.md
---

# 2669. MambaSIC: Mamba-based Stereo Image Compression with Bi-directional Multi-reference Entropy Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** MambaSIC: Mamba-based Stereo Image Compression with Bi-directional Multi-reference Entropy Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_MambaSIC_Mamba-based_Stereo_Image_Compression_with_Bi-directional_Multi-reference_Entropy_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_MambaSIC_Mamba-based_Stereo_Image_Compression_with_Bi-directional_Multi-reference_Entropy_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Stereo image compression (SIC) has become increasingly vital with its applications surging in fields
such as 3D reconstruction and autonomous navigation. Previous methods leverage cross-attention to
model inter-view redundancy and employ autoregressive entropy models to predict probability
distributions, achieving impressive rate-distortion performance. However, they suffer from slow
coding speed due to the quadratic complexity of cross-attention mechanisms and the spatial
autoregressive iterations of the entropy models. To address these limitations, we propose MambaSIC,
which introduces two key innovations. First, we propose a Mamba-based stereo visual state space
block (stereo VSSB) that leverages its linear complexity and long-range modeling capabilities to
more rapidly and efficiently capture redundancy information between the two views. Second, to
accelerate the compression process and enhance the accuracy of probability estimation, we introduce
a bi-directional multi-reference entropy model that utilizes a checkerboard partitioning strategy
and the stereo VSSB to get rich inter-view priors. Experimental results demonstrate that our
MambaSIC outperforms the state-of-the-art methods in both compression performance and efficiency.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/image-compression|Image Compression]]
- [[concepts/model-quantization|Model Quantization]]
- [[concepts/neural-compression|Neural Compression]]

## Source note

- [[sources/2669 - MambaSIC - Mamba-based Stereo Image Compression with Bi-directional Multi-reference Entropy Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Qin, Shiyu, Zhang, Xinjie, Liu, Zhening, Wang, Jinpeng, Chen, Bin, Li, Jiawei, Ren, Yifan, Xia, Shu-Tao, Zhang, Jun

