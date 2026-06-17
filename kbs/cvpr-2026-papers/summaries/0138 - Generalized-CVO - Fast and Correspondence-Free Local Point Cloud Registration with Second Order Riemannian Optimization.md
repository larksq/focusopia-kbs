---
doc_type: short
full_text: sources/0138 - Generalized-CVO - Fast and Correspondence-Free Local Point Cloud Registration with Second Order Riemannian Optimization.md
---

# 0138. Generalized-CVO: Fast and Correspondence-Free Local Point Cloud Registration with Second Order Riemannian Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generalized-CVO: Fast and Correspondence-Free Local Point Cloud Registration with Second Order Riemannian Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Generalized-CVO_Fast_and_Correspondence-Free_Local_Point_Cloud_Registration_with_Second_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Generalized-CVO_Fast_and_Correspondence-Free_Local_Point_Cloud_Registration_with_Second_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose a fast and correspondence-free local point cloud registration method that leverages
geometric surface structure and reproducing kernel Hilbert space (RKHS) embeddings. The method
represents point clouds as continuous functions with point-wise anisotropic kernels that encode
local geometry. This formulation improves alignment along surface normals while relaxing alignment
along tangential directions. To solve the resulting registration problem, we propose a second-order
on-manifold optimization scheme with approximate Riemannian Hessians, achieving a speedup of up to
10x over the first-order solvers used in prior correspondence-free RKHS-based methods. We
demonstrate improved frame-to-frame LiDAR and RGB-D tracking accuracy across diverse indoor and
outdoor datasets. On a LiDAR tracking registration task in the driving domain, we achieve a
reduction of >55% in both translational and rotational drift in challenging feature-sparse
environments. On object registration benchmarks, we show improved robustness over ICP-based methods
and further gains when refining global initialization, particularly under moderate misalignment.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/point-tracking|Point Tracking]]

## Source note

- [[sources/0138 - Generalized-CVO - Fast and Correspondence-Free Local Point Cloud Registration with Second Order Riemannian Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Ray, Greiff, Marcus, Lew, Thomas, Subosits, John

