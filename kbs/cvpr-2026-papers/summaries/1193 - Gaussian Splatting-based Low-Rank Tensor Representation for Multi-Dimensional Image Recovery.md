---
doc_type: short
full_text: sources/1193 - Gaussian Splatting-based Low-Rank Tensor Representation for Multi-Dimensional Image Recovery.md
---

# 1193. Gaussian Splatting-based Low-Rank Tensor Representation for Multi-Dimensional Image Recovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** Gaussian Splatting-based Low-Rank Tensor Representation for Multi-Dimensional Image Recovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zeng_Gaussian_Splatting-based_Low-Rank_Tensor_Representation_for_Multi-Dimensional_Image_Recovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zeng_Gaussian_Splatting-based_Low-Rank_Tensor_Representation_for_Multi-Dimensional_Image_Recovery_CVPR_2026_paper.pdf

## Abstract-backed summary

Tensor singular value decomposition (t-SVD) is a promising tool for multi-dimensional image
representation, which decomposes a multi-dimensional image into a latent tensor and an accompanying
transform matrix. However, two critical limitations of t-SVD methods persist: (1) the approximation
of the latent tensor (e.g., tensor factorizations) is coarse and fails to accurately capture spatial
local high-frequency information; (2) the transform matrix is composed of fixed basis atoms (e.g.,
complex exponential atoms in DFT and cosine atoms in DCT) and cannot precisely capture local
high-frequency information along the mode-3 fibers. To address these two limitations, we propose a
Gaussian Splatting-based Low-rank tensor Representation (GSLR) framework, which compactly and
continuously represents multi-dimensional images. Specifically, we leverage tailored 2D Gaussian
splatting and 1D Gaussian splatting to generate the latent tensor and transform matrix,
respectively. The 2D and 1D Gaussian splatting are indispensable and complementary under this
representation framework, which enjoys a powerful representation capability, especially for local
high-frequency information. To evaluate the representation ability of the proposed GSLR, we develop
an unsupervised GSLR-based multi-dimensional image recovery model. Extensive experiments on
multi-dimensional image recovery demonstrate that GSLR consistently outperforms state-of-the-art
methods, particularly in capturing local high-frequency information.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Source note

- [[sources/1193 - Gaussian Splatting-based Low-Rank Tensor Representation for Multi-Dimensional Image Recovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zeng, Yiming, Zhao, Xi-Le, Wu, Wei-Hao, Ji, Teng-Yu, Wang, Chao

