---
doc_type: source
venue: CVPR 2026
paper_index: 3044
---

# 3044. SwiftTailor: Efficient 3D Garment Generation with Geometry Image Representation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pham_SwiftTailor_Efficient_3D_Garment_Generation_with_Geometry_Image_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pham_SwiftTailor_Efficient_3D_Garment_Generation_with_Geometry_Image_Representation_CVPR_2026_paper.pdf
- Authors: Pham, Phuc, Tran, Uy Dieu, Hua, Binh-Son, Nguyen, Phong
- Local PDF: not downloaded

## Linked summary

- [[summaries/3044 - SwiftTailor - Efficient 3D Garment Generation with Geometry Image Representation]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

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

