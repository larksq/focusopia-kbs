---
doc_type: short
full_text: sources/1617 - MatSpray - Fusing 2D Material World Knowledge on 3D Geometry.md
---

# 1617. MatSpray: Fusing 2D Material World Knowledge on 3D Geometry

**Source type:** CVPR 2026 accepted paper
**Paper title:** MatSpray: Fusing 2D Material World Knowledge on 3D Geometry
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Langsteiner_MatSpray_Fusing_2D_Material_World_Knowledge_on_3D_Geometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Langsteiner_MatSpray_Fusing_2D_Material_World_Knowledge_on_3D_Geometry_CVPR_2026_paper.pdf

## Abstract-backed summary

Manual modeling of material parameters and 3D geometry is a time consuming yet essential task in the
gaming and film industries. While recent advances in 3D reconstruction have enabled accurate
approximations of scene geometry and appearance, these methods often fall short in relighting
scenarios due to the lack of precise, spatially varying material parameters. At the same time,
diffusion models operating on 2D images have shown strong performance in predicting physically based
rendering (PBR) properties such as albedo, roughness, and metallicity. However, transferring these
2D material maps onto reconstructed 3D geometry remains a significant challenge. We propose a
framework for fusing 2D material data into 3D geometry using a combination of novel learning-based
and projection-based approaches. We begin by reconstructing scene geometry via Gaussian Splatting.
From the input images, a diffusion model generates 2D maps for albedo, roughness, and metallic
parameters. Any existing diffusion model that can convert images or videos to PBR materials can be
applied. The predictions are further integrated into the 3D representation either by optimizing an
image-based loss or by directly projecting the material parameters onto the Gaussians using Gaussian
ray tracing. To enhance fine-scale accuracy and multi-view consistency, we further introduce a
light-weight neural refinement step (Neural Merger), which takes ray-traced material features as
input and produces detailed adjustments. Our results demonstrate that the proposed methods
outperform existing techniques in both quantitative metrics and perceived visual realism. This
enables more accurate, relightable, and photorealistic renderings from reconstructed scenes,
significantly improving the realism and efficiency of asset creation workflows in content production
pipelines.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1617 - MatSpray - Fusing 2D Material World Knowledge on 3D Geometry]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Langsteiner, Philipp, Dihlmann, Jan-Niklas, Lensch, Hendrik

