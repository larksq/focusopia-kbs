---
doc_type: short
full_text: sources/1167 - MatE - Material Extraction from Single-Image via Geometric Prior.md
---

# 1167. MatE: Material Extraction from Single-Image via Geometric Prior

**Source type:** CVPR 2026 accepted paper
**Paper title:** MatE: Material Extraction from Single-Image via Geometric Prior
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_MatE_Material_Extraction_from_Single-Image_via_Geometric_Prior_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_MatE_Material_Extraction_from_Single-Image_via_Geometric_Prior_CVPR_2026_paper.pdf

## Abstract-backed summary

The creation of high-fidelity, physically-based rendering (PBR) materials remains a bottleneck in
many graphics pipelines, typically requiring specialized equipment and expert-driven
post-processing. To democratize this process, we present MatE, a novel method for generating
tileable PBR materials from a single image taken under unconstrained, real-world conditions. Given
an image and a user-provided mask, MatE first performs coarse rectification using an estimated depth
map as a geometric prior, and then employs a dual-branch diffusion model. Leveraging a learned
consistency from rotation-aligned and scale-aligned training data, this model further rectifies
residual distortions from the coarse result and translates it into a complete set of material maps,
including albedo, normal, roughness and height. Our framework achieves invariance to the unknown
illumination and perspective of the input image, allowing for the recovery of intrinsic material
properties from casual captures. Through comprehensive experiments on both synthetic and real-world
data, we demonstrate the efficacy and robustness of our approach, enabling users to create realistic
materials from real-world images.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/1167 - MatE - Material Extraction from Single-Image via Geometric Prior]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zeyu, Zhai, Wei, Yang, Jian, Cao, Yang

