---
doc_type: short
full_text: sources/1215 - UniLight - A Unified Representation for Lighting.md
---

# 1215. UniLight: A Unified Representation for Lighting

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniLight: A Unified Representation for Lighting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_UniLight_A_Unified_Representation_for_Lighting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_UniLight_A_Unified_Representation_for_Lighting_CVPR_2026_paper.pdf

## Abstract-backed summary

Lighting has a strong influence on visual appearance, yet understanding and representing lighting in
images remains notoriously difficult. Various lighting representations exist, such as environment
maps, irradiance, spherical harmonics, or text, but they are incompatible, which limits cross-modal
transfer. We thus propose UniLight, a joint latent space as lighting representation, that unifies
multiple modalities within a shared embedding. Modality-specific encoders for text, images,
irradiance, and environment maps are trained contrastively to align their representations, with an
auxiliary spherical-harmonics prediction task reinforcing directional understanding. Our multi-modal
data pipeline enables large-scale training and evaluation across three tasks: lighting-based
retrieval, environment-map generation, and lighting control in diffusion-based image synthesis.
Experiments show that our representation captures consistent and transferable lighting features,
enabling flexible manipulation across modalities.

## Key concepts

- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1215 - UniLight - A Unified Representation for Lighting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zitian, Georgiev, Iliyan, Fischer, Michael, Hold-Geoffroy, Yannick, Lalonde, Jean-Francois, Deschaintre, Valentin

