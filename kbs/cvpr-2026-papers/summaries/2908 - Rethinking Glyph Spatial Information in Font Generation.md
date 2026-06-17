---
doc_type: short
full_text: sources/2908 - Rethinking Glyph Spatial Information in Font Generation.md
---

# 2908. Rethinking Glyph Spatial Information in Font Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking Glyph Spatial Information in Font Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Su_Rethinking_Glyph_Spatial_Information_in_Font_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Su_Rethinking_Glyph_Spatial_Information_in_Font_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Few-shot Font Generation (FFG) aims to create a complete font from a limited number of references,
offering significant practical value. However, existing methods neglect glyph spatial information,
which leads to two critical limitations. At the pipeline level, distorted rendering introduces
spatial bias, impairing vectorization and dataset quality, and this problem is compounded by the
lack of unified standards, which undermines a unified benchmark. At the model level, the implicit
coupling of shape and position hinders fine-grained optimization and generalization. We address
these challenges in the context of Chinese font generation, where glyph complexity demands superior
model capability. Consequently, we first propose a Spatial-Preserving Rendering (SPR) scheme, which
eliminates spatial bias and enables accurate vectorization. Alongside, we release an OFL-licensed
Chinese font dataset to establish a unified benchmark. Then, technically, we propose
GlyphSpatialNet, a two-stage framework to explicitly model glyph spatial information in pixel space.
In first stage, we design a Shape-Position Decoupling (SPD) architecture and a Gradient Broadcasting
Module (GBM) to achieve font style transfer in low resolution. In second stage, we design Style
Detail Enhancement (SDE), which refines the style details for high resolution outputs. Extensive
experiments demonstrate the effectiveness of our approach. Code and dataset are available at
https://github.com/sp777g/GlyphSpatialNet.

## Key concepts

- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2908 - Rethinking Glyph Spatial Information in Font Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Su, Peng, Yang, Xi

