---
doc_type: short
full_text: sources/1650 - GaussianGrow - Geometry-aware Gaussian Growing from 3D Point Clouds with Text Guidance.md
---

# 1650. GaussianGrow: Geometry-aware Gaussian Growing from 3D Point Clouds with Text Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** GaussianGrow: Geometry-aware Gaussian Growing from 3D Point Clouds with Text Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_GaussianGrow_Geometry-aware_Gaussian_Growing_from_3D_Point_Clouds_with_Text_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_GaussianGrow_Geometry-aware_Gaussian_Growing_from_3D_Point_Clouds_with_Text_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting has demonstrated superior performance in rendering efficiency and quality, yet
the generation of 3D Gaussians still remains a challenge without proper geometric priors. Existing
methods have explored predicting point maps as geometric references for inferring Gaussian
primitives, while the unreliable estimated geometries may lead to poor generations. In this work, we
introduce GaussianGrow, a novel approach that generates 3D Gaussians by learning to grow them from
easily accessible 3D point clouds, naturally enforcing geometric accuracy in Gaussian generation.
Specifically, we design a text-guided Gaussian growing scheme that leverages a multi-view diffusion
model to synthesize consistent appearances from input point clouds for supervision. To mitigate
artifacts caused by fusing neighboring views, we constrain novel views generated at non-preset
camera poses identified in overlapping regions across different views. For completing the
hard-to-observe regions, we propose to iteratively detect the camera pose by observing the largest
un-grown regions in point clouds and inpainting them by inpainting the rendered view with a
pretrained 2D diffusion model. The process continues until complete Gaussians are generated. We
extensively evaluate GaussianGrow on text-guided Gaussian generation from synthetic and even
real-scanned point clouds.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]

## Source note

- [[sources/1650 - GaussianGrow - Geometry-aware Gaussian Growing from 3D Point Clouds with Text Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Weiqi, Zhou, Junsheng, Geng, Haotian, Shi, Kanle, Xu, Shenkun, Fang, Yi, Liu, Yu-Shen

