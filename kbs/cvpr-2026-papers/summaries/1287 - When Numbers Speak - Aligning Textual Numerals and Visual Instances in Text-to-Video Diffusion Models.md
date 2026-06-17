---
doc_type: short
full_text: sources/1287 - When Numbers Speak - Aligning Textual Numerals and Visual Instances in Text-to-Video Diffusion Models.md
---

# 1287. When Numbers Speak: Aligning Textual Numerals and Visual Instances in Text-to-Video Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Numbers Speak: Aligning Textual Numerals and Visual Instances in Text-to-Video Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_When_Numbers_Speak_Aligning_Textual_Numerals_and_Visual_Instances_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_When_Numbers_Speak_Aligning_Textual_Numerals_and_Visual_Instances_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-video diffusion models have enabled open-ended video synthesis, but often struggle with
generating the correct number of objects specified in a prompt. We introduce NUMINA, a training-free
identify-then-guide framework for improved numerical alignment. NUMINA identifies prompt-layout
inconsistencies by selecting discriminative self- and cross-attention heads to derive a countable
latent layout. It then refines this layout conservatively and modulates cross-attention to guide
regeneration. On the introduced CountBench, NUMINA improves counting accuracy by up to 7.4% on
Wan2.1-1.3B, and by 4.9% and 5.5% on 5B and 14B models, respectively. Furthermore, CLIP alignment is
improved while maintaining temporal consistency. These results demonstrate that structural guidance
complements seed search and prompt enhancement, offering a practical path toward count-accurate
text-to-video diffusion. The code is available at https://github.com/H-EmbodVis/NUMINA.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1287 - When Numbers Speak - Aligning Textual Numerals and Visual Instances in Text-to-Video Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Zhengyang, Chen, Yu, Zhou, Xin, Li, Xiaofan, Chen, Xiwu, Liang, Dingkang, Bai, Xiang

