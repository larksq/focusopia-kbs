---
doc_type: short
full_text: sources/3957 - Routing on Demand - DSNet for Efficient Progressive Point Cloud Denoising.md
---

# 3957. Routing on Demand: DSNet for Efficient Progressive Point Cloud Denoising

**Source type:** CVPR 2026 accepted paper
**Paper title:** Routing on Demand: DSNet for Efficient Progressive Point Cloud Denoising
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_Routing_on_Demand_DSNet_for_Efficient_Progressive_Point_Cloud_Denoising_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_Routing_on_Demand_DSNet_for_Efficient_Progressive_Point_Cloud_Denoising_CVPR_2026_paper.pdf

## Abstract-backed summary

Point cloud denoising is a critical preprocessing step for enhancing the reliability and accuracy of
3D perception systems. Most existing progressive denoising methods rely on fixed iterative pipelines
that process all regions uniformly, resulting in redundant computation and over-smoothing of
geometric details when handling point clouds with non-uniform noise distributions. To overcome these
limitations, we introduce Dynamic Skip Net (DSNet), a novel progressive denoising framework that
enables routing on demand by adaptively determining the optimal denoising path for each local patch
based on its noise characteristics. DSNet incorporates a noise discriminator that quantifies local
noise intensity by analyzing normal similarity, and a reverse monotonic decision function that maps
this measure to an appropriate denoising module. Furthermore, we propose a path-selective iteration
mechanism that dynamically re-evaluates the restoration state and re-plans the denoising route at
each stage, enabling cross-stage skipping to minimize unnecessary computation. Extensive experiments
on multiple benchmarks demonstrate that DSNet achieves state-of-the-art performance in noise
suppression, geometric fidelity, and computational efficiency. The code is available at
https://github.com/cz-61/DSNet

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/point-cloud-denoising|Point Cloud Denoising]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Source note

- [[sources/3957 - Routing on Demand - DSNet for Efficient Progressive Point Cloud Denoising]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Xiaoqian, Xiao, Dong, Li, Husen, Liu, Zheng, Chen, Renjie

