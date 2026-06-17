---
doc_type: short
full_text: sources/2562 - FontCrafter - High-Fidelity Element-Driven Artistic Font Creation with Visual In-Context Generation.md
---

# 2562. FontCrafter: High-Fidelity Element-Driven Artistic Font Creation with Visual In-Context Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FontCrafter: High-Fidelity Element-Driven Artistic Font Creation with Visual In-Context Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_FontCrafter_High-Fidelity_Element-Driven_Artistic_Font_Creation_with_Visual_In-Context_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_FontCrafter_High-Fidelity_Element-Driven_Artistic_Font_Creation_with_Visual_In-Context_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Artistic font generation aims to synthesize stylized glyphs based on a reference style. However,
existing approaches suffer from limited style diversity and coarse control. In this work, we explore
the potential of element-driven artistic font generation. Elements are the fundamental visual units
of a font, serving as reference images for the desired style. Conceptually, we categorize elements
into object elements (e.g., flowers or stones) with distinct structures and amorphous elements
(e.g., flames or clouds) with unstructured textures. We introduce FontCrafter, an element-driven
framework for font creation, and construct a large-scale dataset, ElementFont, which contains
diverse element types and high-quality glyph images. However, achieving high-fidelity reconstruction
of both texture and structure of reference elements remains challenging. To address this, we propose
an in-context generation strategy that treats element images as visual context and uses an
inpainting model to transfer element styles into glyph regions at the pixel level. To further
control glyph shapes, we design a lightweight Context-aware Mask Adapter (CMA) that injects shape
information. Moreover, a training-free attention redirection mechanism enables region-aware style
control and suppresses stroke hallucination. In addition, edge repainting is applied to make
boundaries more natural. Extensive experiments demonstrate that FontCrafter achieves strong
zero-shot generation performance, particularly in preserving structural and textural fidelity, while
also supporting flexible controls such as style mixture.

## Key concepts

- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2562 - FontCrafter - High-Fidelity Element-Driven Artistic Font Creation with Visual In-Context Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Wuyang, Tan, Chengkai, Ge, Chang, Hong, Binye, Yang, Su, Ma, Yongjiu

