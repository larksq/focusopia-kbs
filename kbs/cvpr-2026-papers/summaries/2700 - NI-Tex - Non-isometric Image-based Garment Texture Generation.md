---
doc_type: short
full_text: sources/2700 - NI-Tex - Non-isometric Image-based Garment Texture Generation.md
---

# 2700. NI-Tex: Non-isometric Image-based Garment Texture Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** NI-Tex: Non-isometric Image-based Garment Texture Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shan_NI-Tex_Non-isometric_Image-based_Garment_Texture_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shan_NI-Tex_Non-isometric_Image-based_Garment_Texture_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing industrial 3D garment meshes already cover most real-world clothing geometries, yet their
texture diversity remains limited. To acquire more realistic textures, generative methods are often
used to extract Physically-based Rendering (PBR) textures and materials from large collections of
wild images and project them back onto garment meshes. However, most image-conditioned texture
generation approaches require strict topological consistency between the input image and the input
3D mesh, or rely on accurate mesh deformation to match to the image poses, which significantly
constrains the texture generation quality and flexibility.To address the challenging problem of
non-isometric image-based garment texture generation, we construct 3D Garment Videos, a physically
simulated, garment-centric dataset that provides consistent geometry and material supervision across
diverse deformations, enabling robust cross-pose texture learning. We further employ Nano Banana for
high-quality non-isometric image editing, achieving reliable cross-topology texture generation
between non-isometric image-geometry pairs. Finally, we propose an iterative baking method via
uncertainty-guided view selection and reweighting that fuses multi-view predictions into seamless,
production-ready PBR textures. Through extensive experiments, we demonstrate that our feedforward
dual-branch architecture generates versatile and spatially aligned PBR materials suitable for
industry-level 3D garment design.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2700 - NI-Tex - Non-isometric Image-based Garment Texture Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shan, Hui, Li, Ming, Yang, Haitao, Zheng, Kai, Zheng, Sizhe, Fu, Yanwei, Huang, Xiangru

