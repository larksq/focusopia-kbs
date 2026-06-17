---
doc_type: short
full_text: sources/0018 - AD-GBC - Anisotropic Granular-Ball Skip-Connection Refiner for UNet-Based Medical Image Segmentation.md
---

# 0018. AD-GBC: Anisotropic Granular-Ball Skip-Connection Refiner for UNet-Based Medical Image Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** AD-GBC: Anisotropic Granular-Ball Skip-Connection Refiner for UNet-Based Medical Image Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shen_AD-GBC_Anisotropic_Granular-Ball_Skip-Connection_Refiner_for_UNet-Based_Medical_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_AD-GBC_Anisotropic_Granular-Ball_Skip-Connection_Refiner_for_UNet-Based_Medical_Image_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Prototype or region-attention modules have recently improved medical image segmentation but still
suffer from two fundamental limitations: 1) they represent each semantic concept as a point or
isotropic region, failing to capture the inherently anisotropic geometry of real feature
distributions; and 2) many rely on non-differentiable clustering or one-way kernel weighting, which
restricts their ability to form coherent region-level representations. We address these issues with
the Anisotropic Differentiable Granular-Ball (AD-GBC) module, which generalizes prototypes into
learnable geometric regions parameterized by a center and an anisotropic vector scale. AD-GBC
aggregates local features into region-level semantics and redistributes the refined representation
back to pixels in a fully differentiable manner, enabling geometry-aware refinement within modern
UNet-style architectures. Two geometric regularizers, a Wasserstein-based diversity loss and a scale
consistency loss, mitigate center collapse and encourage stable, well-formed region geometry.AD-GBC
yields consistent improvements across four widely used medical segmentation benchmarks (BUSI, GlaS,
CVC-ClinicDB, ISIC17) when integrated into two strong backbones (Rolling-UNet and U-KAN),
demonstrating that the proposed geometric region formulation generalizes well across different
imaging conditions. The code is available at https://github.com/SiaShen-dot/AD-GBC.

## Key concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0018 - AD-GBC - Anisotropic Granular-Ball Skip-Connection Refiner for UNet-Based Medical Image Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shen, Xiya, Zhao, Qinglin, Feng, Li

