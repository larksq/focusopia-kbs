---
doc_type: short
full_text: sources/2873 - ConsistCompose - Unified Multimodal Layout Control for Image Composition.md
---

# 2873. ConsistCompose: Unified Multimodal Layout Control for Image Composition

**Source type:** CVPR 2026 accepted paper
**Paper title:** ConsistCompose: Unified Multimodal Layout Control for Image Composition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_ConsistCompose_Unified_Multimodal_Layout_Control_for_Image_Composition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_ConsistCompose_Unified_Multimodal_Layout_Control_for_Image_Composition_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified multimodal models that couple visual understanding with image generation have advanced
rapidly, yet most systems still focus on visual grounding--aligning language with image
regions--while their generative counterpart, linguistic-embedded layout-grounded generation(LELG)
for layout-controllable multi-instance generation, remains underexplored and limits precise
compositional control. We present ConsistCompose, a unified multimodal framework that embeds layout
coordinates directly into language prompts, enabling layout-controlled multi-instance image
generation from Interleaved Image-Text within a single generative interface. We further construct
ConsistCompose3M, a 3.4M multi-instance generation dataset with layout and identity annotations
(2.6M text-guided and 0.8M image-guided data pairs) that provides large-scale supervision for
layout-conditioned generation. Within this framework, LELG is instantiated through
instance-coordinate binding prompts and coordinate-aware classifier-free guidance, which translate
linguistic layout cues into precise spatial control without task-specific branches. Experiments on
COCO-Position and MS-Bench show that ConsistCompose substantially improves spatial accuracy over
layout-controlled baselines while preserving identity fidelity and competitive general multimodal
understanding, establishing a unified paradigm for layout-controllable multimodal image generation.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/2873 - ConsistCompose - Unified Multimodal Layout Control for Image Composition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Xuanke, Li, Boxuan, Han, Xiaoyang, Cai, Zhongang, Yang, Lei, Wang, Quan, Lin, Dahua

