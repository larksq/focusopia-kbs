---
doc_type: short
full_text: sources/1620 - UniTEX - Universal High Fidelity Generative Texturing for 3D Shapes.md
---

# 1620. UniTEX: Universal High Fidelity Generative Texturing for 3D Shapes

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniTEX: Universal High Fidelity Generative Texturing for 3D Shapes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_UniTEX_Universal_High_Fidelity_Generative_Texturing_for_3D_Shapes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_UniTEX_Universal_High_Fidelity_Generative_Texturing_for_3D_Shapes_CVPR_2026_paper.pdf

## Abstract-backed summary

We present UniTEX, a novel two-stage 3D texture generation framework to create high-quality,
consistent textures for 3D assets. Existing approaches predominantly rely on UV-based models in the
second stage to refine textures after reprojecting the generated multi-view images onto the 3D
shapes, which introduces challenges related to topological ambiguity. To address this, we bypass the
limitations of UV mapping by introducing a Large Texturing Model (LTM) that directly regresses
textures in a unified 3D functional space. Moreover, to enable more effective and complete
supervision of LTM, we propose to extend surface-defined textures into a continuous volumetric field
to serve as an advanced training objective, which we refer to as Texture Functions (TF). Finally, we
develop an advanced LoRA-based strategy for efficiently adapting large-scale 2D Diffusion
Transformers (DiTs) for high-quality multi-view texture synthesis as our first stage. Extensive
experiments demonstrate that UniTEX achieves superior visual quality and texture integrity compared
to existing approaches, offering a generalizable and scalable solution for automated 3D texture
generation. Code is available in: https://github.com/HKUST-SAIL/UniTEX

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/material-reconstruction|Material Reconstruction]]

## Source note

- [[sources/1620 - UniTEX - Universal High Fidelity Generative Texturing for 3D Shapes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Yixun, Luo, Kunming, Chen, Xiao, Chen, Rui, Yan, Hongyu, Li, Weiyu, Liu, Jiarui, Tian, Fei-Peng, Tan, Ping

