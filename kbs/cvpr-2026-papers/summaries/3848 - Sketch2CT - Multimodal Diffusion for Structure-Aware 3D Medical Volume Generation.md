---
doc_type: short
full_text: sources/3848 - Sketch2CT - Multimodal Diffusion for Structure-Aware 3D Medical Volume Generation.md
---

# 3848. Sketch2CT: Multimodal Diffusion for Structure-Aware 3D Medical Volume Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Sketch2CT: Multimodal Diffusion for Structure-Aware 3D Medical Volume Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_Sketch2CT_Multimodal_Diffusion_for_Structure-Aware_3D_Medical_Volume_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_Sketch2CT_Multimodal_Diffusion_for_Structure-Aware_3D_Medical_Volume_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion probabilistic models have demonstrated significant potential in generating high-quality,
realistic medical images, providing a promising solution to the persistent challenge of data
scarcity in the medical field. Nevertheless, producing 3D medical volumes with anatomically
consistent structures under multimodal conditions remains a complex and unresolved problem. We
introduce Sketch2CT, a multimodal diffusion framework for structure-aware 3D medical volume
generation, jointly guided by a user-provided 2D sketch and a textual description that captures 3D
geometric semantics. The framework initially generates 3D segmentation masks of the target organ
from random noise, conditioned on both modalities. To effectively align and fuse these inputs, we
propose two key modules that refine sketch features with localized textual cues and integrate global
sketch-text representations. Built upon a capsule-attention backbone, these modules leverage the
complementary strengths of sketches and text to produce anatomically accurate organ shapes. The
synthesized segmentation masks subsequently guide a latent diffusion model for 3D CT volume
synthesis, enabling realistic reconstruction of organ appearances that are consistent with
user-defined sketches and descriptions. Extensive experiments on public CT datasets demonstrate that
Sketch2CT achieves superior performance in generating multimodal medical volumes. Its controllable,
low-cost generation pipeline enables principled, efficient augmentation of medical datasets. Code is
available at https://github.com/adlsn/Sketch2CT.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3848 - Sketch2CT - Multimodal Diffusion for Structure-Aware 3D Medical Volume Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: An, Delin, Wang, Chaoli

