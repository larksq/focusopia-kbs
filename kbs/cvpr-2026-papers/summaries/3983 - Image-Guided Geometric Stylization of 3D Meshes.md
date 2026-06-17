---
doc_type: short
full_text: sources/3983 - Image-Guided Geometric Stylization of 3D Meshes.md
---

# 3983. Image-Guided Geometric Stylization of 3D Meshes

**Source type:** CVPR 2026 accepted paper
**Paper title:** Image-Guided Geometric Stylization of 3D Meshes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Image-Guided_Geometric_Stylization_of_3D_Meshes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Image-Guided_Geometric_Stylization_of_3D_Meshes_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent generative models can create visually plausible 3D representations of objects. However, the
generation process often allows for implicit control signals, such as contextual descriptions, and
rarely supports bold geometric distortions beyond existing data distributions. We propose a
geometric stylization framework that deforms a 3D mesh, allowing it to express the style of an
image. While style is inherently ambiguous, we utilize pre-trained diffusion models to extract an
abstract representation of the provided image. Our coarse-to-fine stylization pipeline can
drastically deform the input 3D model to express a diverse range of geometric variations while
retaining the valid topology of the original mesh and part-level semantics. We also propose an
approximate VAE encoder that provides efficient and reliable gradients from mesh renderings.
Extensive experiments demonstrate that our method can create stylized 3D meshes that reflect unique
geometric features of the pictured assets, such as expressive poses and silhouettes, thereby
supporting the creation of distinctive artistic 3D creations. Project page:
https://changwoonchoi.github.io/GeoStyle

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3983 - Image-Guided Geometric Stylization of 3D Meshes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Changwoon, Lee, Hyunsoo, Jambon, Clément, Vinker, Yael, Kim, Young Min

