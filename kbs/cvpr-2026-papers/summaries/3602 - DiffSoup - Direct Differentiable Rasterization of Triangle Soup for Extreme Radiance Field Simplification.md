---
doc_type: short
full_text: sources/3602 - DiffSoup - Direct Differentiable Rasterization of Triangle Soup for Extreme Radiance Field Simplification.md
---

# 3602. DiffSoup: Direct Differentiable Rasterization of Triangle Soup for Extreme Radiance Field Simplification

**Source type:** CVPR 2026 accepted paper
**Paper title:** DiffSoup: Direct Differentiable Rasterization of Triangle Soup for Extreme Radiance Field Simplification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tojo_DiffSoup_Direct_Differentiable_Rasterization_of_Triangle_Soup_for_Extreme_Radiance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tojo_DiffSoup_Direct_Differentiable_Rasterization_of_Triangle_Soup_for_Extreme_Radiance_CVPR_2026_paper.pdf

## Abstract-backed summary

Radiance field reconstruction aims to recover high-quality 3D representations from multi-view RGB
images. Recent advances, such as 3D Gaussian splatting, enable real-time rendering with high visual
fidelity on sufficiently powerful graphics hardware. However, efficient online transmission and
rendering across diverse platforms requires drastic model simplification, reducing the number of
primitives by several orders of magnitude. We introduce DiffSoup, a radiance field representation
that employs a soup (i.e., a highly unstructured set) of a small number of triangles with neural
textures and binary opacity. We show that this binary opacity representation is directly
differentiable via stochastic opacity masking, enabling stable training without a mollifier (i.e.,
smooth rasterization). DiffSoup can be rasterized using standard depth testing, enabling seamless
integration into traditional graphics pipelines and interactive rendering on consumer-grade laptops
and mobile devices.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/hdr-imaging|HDR Imaging]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3602 - DiffSoup - Direct Differentiable Rasterization of Triangle Soup for Extreme Radiance Field Simplification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tojo, Kenji, Bickel, Bernd, Umetani, Nobuyuki

