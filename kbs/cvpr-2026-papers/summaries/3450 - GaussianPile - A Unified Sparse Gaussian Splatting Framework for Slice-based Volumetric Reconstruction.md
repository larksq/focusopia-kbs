---
doc_type: short
full_text: sources/3450 - GaussianPile - A Unified Sparse Gaussian Splatting Framework for Slice-based Volumetric Reconstruction.md
---

# 3450. GaussianPile: A Unified Sparse Gaussian Splatting Framework for Slice-based Volumetric Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** GaussianPile: A Unified Sparse Gaussian Splatting Framework for Slice-based Volumetric Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kong_GaussianPile_A_Unified_Sparse_Gaussian_Splatting_Framework_for_Slice-based_Volumetric_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kong_GaussianPile_A_Unified_Sparse_Gaussian_Splatting_Framework_for_Slice-based_Volumetric_CVPR_2026_paper.pdf

## Abstract-backed summary

Slice-based volumetric imaging is widely applied and it demands representations that compress
aggressively while preserving internal structure for analysis. This paper introduces GaussianPile,
unifying 3D Gaussian splatting with an imaging system-aware focus model to address this challenge.
Our new method introduces three key innovations: (i) a slice-aware piling strategy that positions
anisotropic 3D Gaussians to model through-slice contributions, (ii) a differentiable projection
operator that encodes the finite-thickness point spread function of the imaging acquisition system,
and (iii) a compact encoding and joint optimization pipeline that simultaneously reconstructs and
compresses the Gaussian sets. Our CUDA-based design retains the compression and real-time rendering
efficiency of Gaussian primitives while preserving high-frequency internal volumetric detail.
Experiments on microscopy and ultrasound datasets demonstrate that our method reduces storage and
reconstruction cost, sustains diagnostic fidelity, and enables fast 2D visualization, along with 3D
voxelization. In practice, it delivers high-quality results in as few as 3 minutes--up to 11xfaster
than NeRF-based approaches--and achieves consistent 16xcompression over the original voxel grids,
offering a practical path to deployable compression and exploration of slice-based volumetric
datasets.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3450 - GaussianPile - A Unified Sparse Gaussian Splatting Framework for Slice-based Volumetric Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kong, Di, Wang, Yikai, Guo, Wenjie, Bu, Yifan, Zhang, Boya, Duan, Yuexin, Yue, Xiawei, Du, Wenbiao, Zhong, Yiman, Chen, Yuwen, Ma, Cheng

