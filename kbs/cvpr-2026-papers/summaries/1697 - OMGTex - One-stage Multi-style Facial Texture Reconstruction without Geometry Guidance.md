---
doc_type: short
full_text: sources/1697 - OMGTex - One-stage Multi-style Facial Texture Reconstruction without Geometry Guidance.md
---

# 1697. OMGTex: One-stage Multi-style Facial Texture Reconstruction without Geometry Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** OMGTex: One-stage Multi-style Facial Texture Reconstruction without Geometry Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_OMGTex_One-stage_Multi-style_Facial_Texture_Reconstruction_without_Geometry_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_OMGTex_One-stage_Multi-style_Facial_Texture_Reconstruction_without_Geometry_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose OMGTex, an end-to-end diffusion-based framework for reconstructing high-quality and
editable facial UV textures from multi-style facial images. Existing texture reconstruction methods
face two major limitations: (1) Fragility due to reliance on 3D geometry priors, which are difficult
to estimate accurately, especially under facial occlusions or in stylized domains; and (2) A lack of
semantic disentanglement, inhibiting region-specific texture editing and style transfer. Our work
addresses both challenges simultaneously.Our core innovation is a geometry-free pipeline that
directly maps a 2D face image to its corresponding editable UV texture. We introduce two key
techniques: First, to address the challenge of UV misalignment common in diffusion generation, we
introduce a gradient-guided refinement strategy at inference time, which explicitly corrects
structural consistency. Second, we leverage the inherent semantic distribution capability of
diffusion models and design a novel training paradigm to enhance this tendency, enabling
semantic-aware editing of facial texture. Furthermore, to address the data scarcity in multi-style
texture reconstruction, we construct CANVAS, the first comprehensive paired texture reconstruction
dataset covering realistic and diverse stylized domains.To the best of our knowledge, OMGTex is the
first geometry-free inference framework that achieves robust, style-consistent, and editable facial
texture reconstruction across diverse domains. Our method achieves state-of-the-art performance on
facial texture benchmarks. Codes and the pretrained model weights will be publicly released.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/1697 - OMGTex - One-stage Multi-style Facial Texture Reconstruction without Geometry Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Zitong, Qiu, Yuda, Ye, Zisheng, Han, Xiaoguang

