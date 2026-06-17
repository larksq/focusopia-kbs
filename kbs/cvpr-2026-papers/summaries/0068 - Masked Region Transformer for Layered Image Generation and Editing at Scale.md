---
doc_type: short
full_text: sources/0068 - Masked Region Transformer for Layered Image Generation and Editing at Scale.md
---

# 0068. Masked Region Transformer for Layered Image Generation and Editing at Scale

**Source type:** CVPR 2026 accepted paper
**Paper title:** Masked Region Transformer for Layered Image Generation and Editing at Scale
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Masked_Region_Transformer_for_Layered_Image_Generation_and_Editing_at_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Masked_Region_Transformer_for_Layered_Image_Generation_and_Editing_at_CVPR_2026_paper.pdf

## Abstract-backed summary

Layered image generation and editing is a fundamental capability that enables layer-wise reuse,
editing, and composition of generated visual content, analogous to word-level editing in natural
language. Despite its importance, this remains an underexplored area at scale. To address this gap,
we present MRT, a 20B-parameter masked region diffusion model tailored for multi-layer transparent
image generation and editing, trained on over 10M multilingual design samples spanning diverse
aspect ratios and textual prompts. To fully leverage this scale, we make two key technical
contributions. First, we unify three complementary tasks--text-to-layers, image-to-layers, and
layers-to-layers--within a shared masked region diffusion framework, where selective token masking
enables flexible layer-wise generation and editing. Second, to enable overflow layer generation, we
introduce an overflow-aware canvas layer that handles boundary inconsistencies and supports
semi-transparent background synthesis, enabling complete editable layers extending beyond visible
canvas boundaries. Additionally, we apply diffusion distillation to achieve 8-step, real-time
multi-layer generation with minimal quality degradation. Extensive experiments demonstrate that our
framework substantially outperforms prior state-of-the-art approaches, including various commercial
systems, across all three tasks, establishing a new benchmark for multi-layer transparent image
generation. Notably, our model significantly outperforms the concurrent Qwen-Image-Layered model in
image-to-layers quality according to user-study results, while achieving 10~100xfaster inference and
saving a 50%~90% activation GPU memory consumption during image-to-layer inference.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0068 - Masked Region Transformer for Layered Image Generation and Editing at Scale]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tang, Zhicong, Chen, Jingye, Zhang, Zhao, Zhou, Mohan, Liu, Yuchi, Pu, Yifan, Bai, Yalong, Smith, Ethan, Yuan, Yuhui

