---
doc_type: short
full_text: sources/0104 - HeroGS - Hierarchical Guidance for Robust 3D Gaussian Splatting under Sparse Views.md
---

# 0104. HeroGS: Hierarchical Guidance for Robust 3D Gaussian Splatting under Sparse Views

**Source type:** CVPR 2026 accepted paper
**Paper title:** HeroGS: Hierarchical Guidance for Robust 3D Gaussian Splatting under Sparse Views
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_HeroGS_Hierarchical_Guidance_for_Robust_3D_Gaussian_Splatting_under_Sparse_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_HeroGS_Hierarchical_Guidance_for_Robust_3D_Gaussian_Splatting_under_Sparse_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has recently emerged as a promising approach in novel view synthesis,
combining photorealistic rendering with real-time efficiency. However, its success heavily relies on
dense camera coverage; under sparse-view conditions, insufficient supervision leads to irregular
Gaussian distributions--characterized by globally sparse coverage, blurred background, and distorted
high-frequency areas.To address this, we propose HeroGS--Hierarchical Guidance for Robust 3D
Gaussian Splatting--a unified framework that establishes hierarchical guidance across the image,
feature, and parameter levels. At the image level, sparse supervision is converted into pseudo-dense
guidance, globally regularizing the Gaussian distributions and forming a consistent foundation for
subsequent optimization. Building upon this, Feature-Adaptive Densification and Pruning (FADP) at
the feature level leverages low-level features to refine high-frequency details and adaptively
densifies Gaussians in background regions.The optimized distributions then support Co-Pruned
Geometry Consistency (CPG) at parameter level, which guides geometric consistency through parameter
freezing and co-pruning, effectively removing inconsistent splats. The hierarchical guidance
strategy effectively constrains and optimizes the overall Gaussian distributions, thereby enhancing
both structural fidelity and rendering quality.Extensive experiments demonstrate that HeroGS
achieves high-fidelity reconstructions and consistently surpasses state-of-the-art baselines under
sparse-view conditions.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0104 - HeroGS - Hierarchical Guidance for Robust 3D Gaussian Splatting under Sparse Views]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jiashu, Han, Xumeng, Wei, Zhaoyang, Wang, Zipeng, Wang, Kuiran, Li, Guorong, Han, Zhenjun, Jiao, Jianbin

