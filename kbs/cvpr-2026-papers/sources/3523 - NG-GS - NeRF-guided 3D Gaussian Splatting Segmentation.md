---
doc_type: source
venue: CVPR 2026
paper_index: 3523
---

# 3523. NG-GS: NeRF-guided 3D Gaussian Splatting Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_NG-GS_NeRF-guided_3D_Gaussian_Splatting_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_NG-GS_NeRF-guided_3D_Gaussian_Splatting_Segmentation_CVPR_2026_paper.pdf
- Authors: He, Yi, Wang, Tao, Jin, Yi, Lang, Congyan, Li, Yidong, Ling, Haibin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3523 - NG-GS - NeRF-guided 3D Gaussian Splatting Segmentation]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Recent advances in 3D Gaussian Splatting (3DGS) have enabled highly efficient and photorealistic
novel view synthesis. However, segmenting objects accurately in 3DGS remains challenging due to the
discrete nature of Gaussian representations, which often leads to aliasing and artifacts at object
boundaries. In this paper, we introduce NG-GS, a novel framework for high-quality object
segmentation in 3DGS that explicitly addresses boundary discretization. Our approach begins by
automatically identifying ambiguous Gaussians at object boundaries using mask variance analysis. We
then apply radial basis function (RBF) interpolation to construct a spatially continuous feature
field, enhanced by multi-resolution hash encoding for efficient multi-scale representation. A joint
optimization strategy aligns 3DGS with a lightweight NeRF module through alignment and spatial
continuity losses, ensuring smooth and consistent segmentation boundaries. Extensive experiments on
NVOS and LERF-OVS benchmarks demonstrate that our method achieves state-of-the-art performance, with
significant gains in boundary mIoU.

