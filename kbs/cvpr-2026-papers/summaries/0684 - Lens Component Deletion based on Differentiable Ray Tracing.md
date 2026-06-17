---
doc_type: short
full_text: sources/0684 - Lens Component Deletion based on Differentiable Ray Tracing.md
---

# 0684. Lens Component Deletion based on Differentiable Ray Tracing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Lens Component Deletion based on Differentiable Ray Tracing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Lens_Component_Deletion_based_on_Differentiable_Ray_Tracing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Lens_Component_Deletion_based_on_Differentiable_Ray_Tracing_CVPR_2026_paper.pdf

## Abstract-backed summary

To achieve compactness or cost reduction for optical lens systems, designers typically rely on
commercial software to design lens systems independently of post-processing algorithms, leading to
excessive dependence on designers' expertise and often requiring significant time. Recently, joint
optimization approaches utilizing differentiable ray tracing have emerged, demonstrating significant
potential in lens design tasks. However, existing pipelines lack accurate and efficient diffraction
modeling capabilities for miniature optical systems. In this work, we propose a novel lens component
deletion pipeline for miniature optical systems, which automatically deletes the suitable lens
component, and then optimizes both the lens system and the post-processing network to achieve joint
aberration correction. Additionally, we introduce a novel metric for evaluating the contribution of
each lens component within an optical system, aimed at identifying the lens component that has the
least impact on the system. We also develop an efficient differentiable point spread function
estimation method based on the Rayleigh-Sommerfeld diffraction model, significantly reducing GPU
memory consumption. Our proposed pipeline achieves lens component deletion while maintaining imaging
quality comparable to the original lens system, thereby enabling the compactness or cost-effective
optimization of miniature optical systems. Project page: https://github.com/WenguanZhang/HappyLens

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]

## Source note

- [[sources/0684 - Lens Component Deletion based on Differentiable Ray Tracing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Wenguan, Zhang, Qirun, Sun, Tuo, He, Jiajian, Xu, Jiahui, Feng, Huajun, Li, Qi

