---
doc_type: short
full_text: sources/3044 - SwiftTailor - Efficient 3D Garment Generation with Geometry Image Representation.md
---

# 3044. SwiftTailor: Efficient 3D Garment Generation with Geometry Image Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SwiftTailor: Efficient 3D Garment Generation with Geometry Image Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pham_SwiftTailor_Efficient_3D_Garment_Generation_with_Geometry_Image_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pham_SwiftTailor_Efficient_3D_Garment_Generation_with_Geometry_Image_Representation_CVPR_2026_paper.pdf

## Abstract-backed summary

Realistic and efficient 3D garment generation remains a longstanding challenge in computer vision
and digital fashion. Existing methods typically rely on large vision- language models to produce
serialized representations of 2D sewing patterns, which are then transformed into simulation-ready
3D meshes using garment modeling framework such as GarmentCode. Although these approaches yield
high-quality results, they often suffer from slow inference times, ranging from 30 seconds to a
minute. In this work, we introduce SwiftTailor, a novel two-stage framework that unifies
sewing-pattern reasoning and geometry-based mesh synthesis through a compact geometry image
representation. SwiftTailor comprises two lightweight modules: PatternMaker, an efficient
vision-language model that predicts sewing patterns from diverse input modalities, and GarmentSewer,
an efficient dense prediction transformer that converts these patterns into a novel Garment Geometry
Image, encoding the 3D surface of all garment panels in a unified UV space. The final 3D mesh is
reconstructed through an efficient inverse mapping process that incorporates remeshing and dynamic
stitching algorithms to directly assemble the garment, thereby amortizing the cost of physical
simulation. Extensive experiments on the Multimodal GarmentCodeData demonstrate that SwiftTailor
achieves state-of-the-art accuracy and visual fidelity while significantly reducing inference time.
This work offers a scalable, interpretable, and high-performance solution for next-generation 3D
garment generation.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3044 - SwiftTailor - Efficient 3D Garment Generation with Geometry Image Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pham, Phuc, Tran, Uy Dieu, Hua, Binh-Son, Nguyen, Phong

