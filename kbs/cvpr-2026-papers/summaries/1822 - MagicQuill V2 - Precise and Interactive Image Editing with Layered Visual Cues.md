---
doc_type: short
full_text: sources/1822 - MagicQuill V2 - Precise and Interactive Image Editing with Layered Visual Cues.md
---

# 1822. MagicQuill V2: Precise and Interactive Image Editing with Layered Visual Cues

**Source type:** CVPR 2026 accepted paper
**Paper title:** MagicQuill V2: Precise and Interactive Image Editing with Layered Visual Cues
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_MagicQuill_V2_Precise_and_Interactive_Image_Editing_with_Layered_Visual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_MagicQuill_V2_Precise_and_Interactive_Image_Editing_with_Layered_Visual_CVPR_2026_paper.pdf

## Abstract-backed summary

We propose MagicQuill V2, a novel framework that introduces a layered composition paradigm to
generative image editing, bridging the gap between the semantic power of modern diffusion models and
the granular control of traditional graphics software. While state-of-the-art diffusion transformers
excel at holistic generation, their use of singular, monolithic prompts fails to disentangle
distinct user intentions for content, position, and style. To overcome this limitation, our method
deconstructs creative intent into a stack of independently controllable visual cues: a content layer
for what to create, a spatial layer for where to place it, a structural layer for how it is shaped,
and a color layer for its palette. Our technical contributions include a specialized data generation
pipeline for context-aware content integration, a unified control module to process all visual cues,
and a fine-tuned spatial branch for precise local editing, including object removal. Extensive
experiments validate that this layered approach effectively resolves the user intention gap,
granting creators direct, intuitive, and powerful control over the generative process.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]

## Source note

- [[sources/1822 - MagicQuill V2 - Precise and Interactive Image Editing with Layered Visual Cues]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Zichen, Yu, Yue, Ouyang, Hao, Wang, Qiuyu, Ma, Shuailei, Cheng, Ka Leong, Wang, Wen, Bai, Qingyan, Zhang, Yuxuan, Zeng, Yanhong, Li, Yixuan, Zhu, Xing, Shen, Yujun, Chen, Qifeng

