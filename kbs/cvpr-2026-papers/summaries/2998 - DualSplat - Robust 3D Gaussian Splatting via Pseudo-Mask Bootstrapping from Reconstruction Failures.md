---
doc_type: short
full_text: sources/2998 - DualSplat - Robust 3D Gaussian Splatting via Pseudo-Mask Bootstrapping from Reconstruction Failures.md
---

# 2998. DualSplat: Robust 3D Gaussian Splatting via Pseudo-Mask Bootstrapping from Reconstruction Failures

**Source type:** CVPR 2026 accepted paper
**Paper title:** DualSplat: Robust 3D Gaussian Splatting via Pseudo-Mask Bootstrapping from Reconstruction Failures
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_DualSplat_Robust_3D_Gaussian_Splatting_via_Pseudo-Mask_Bootstrapping_from_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_DualSplat_Robust_3D_Gaussian_Splatting_via_Pseudo-Mask_Bootstrapping_from_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

While 3D Gaussian Splatting (3DGS) achieves real-time photorealistic rendering, its performance
degrades significantly when training images contain transient objects that violate multi-view
consistency. Existing methods face a circular dependency: accurate transient detection requires a
well-reconstructed static scene, while clean reconstruction itself depends on reliable transient
masks. We address this challenge with DualSplat, a Failure-to-Prior framework that converts
first-pass reconstruction failures into explicit priors for a second reconstruction stage. We
observe that transients, which appear in only a subset of views, often manifest as incomplete
fragments during conservative initial training.We exploit these failures to construct object-level
pseudo-masks by combining photometric residuals, feature mismatches, and SAM2 instance boundaries.
These pseudo-masks then guide a clean second-pass 3DGS optimization, while a lightweight MLP refines
them online by gradually shifting from prior supervision to self-consistency. Experiments on
RobustNeRF and NeRF On-the-go show that DualSplat outperforms existing baselines, demonstrating
particularly clear advantages in transient-heavy scenes and transient regions.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/2998 - DualSplat - Robust 3D Gaussian Splatting via Pseudo-Mask Bootstrapping from Reconstruction Failures]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xu, Wang, Zhiru, Xie, Shiyun, Pan, Chengwei, Chen, Yisong

