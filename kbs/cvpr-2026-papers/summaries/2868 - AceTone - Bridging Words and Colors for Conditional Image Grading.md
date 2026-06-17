---
doc_type: short
full_text: sources/2868 - AceTone - Bridging Words and Colors for Conditional Image Grading.md
---

# 2868. AceTone: Bridging Words and Colors for Conditional Image Grading

**Source type:** CVPR 2026 accepted paper
**Paper title:** AceTone: Bridging Words and Colors for Conditional Image Grading
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_AceTone_Bridging_Words_and_Colors_for_Conditional_Image_Grading_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_AceTone_Bridging_Words_and_Colors_for_Conditional_Image_Grading_CVPR_2026_paper.pdf

## Abstract-backed summary

Color affects how we interpret image style and emotion. Previous color grading methods rely on
patch-wise recoloring or fixed filter banks, struggling to generalize across creative intents or
align with human aesthetic preferences. In this study, we propose **AceTone**, the first approach
that supports multimodal conditioned color grading within a unified framework. AceTone formulates
grading as a generative color transformation task, where a model directly produces 3D-LUTs
conditioned on text prompts or reference images. We develop a VQ-VAE-based tokenizer which
compresses a 3x32^3 LUT vector to 64 discrete tokens with \Delta \text E <2 fidelity. We further
build a large-scale dataset, AceTone-800K, and train a vision-language model to predict LUT tokens,
followed by reinforcement learning to align outputs with perceptual fidelity and aesthetics.
Experiments show that AceTone achieves state-of-the-art performance on both text-guided and
reference-guided grading tasks, improving LPIPS by up to **50%** over existing methods. Human
evaluations confirm that AceTone's results are visually pleasing and stylistically coherent,
demonstrating a new pathway toward language-driven, aesthetic-aligned color grading. Project Page:
github.com/martian422/AceTone.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2868 - AceTone - Bridging Words and Colors for Conditional Image Grading]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Tianren, Liao, Mingxiang, Zhang, Xijin, Ye, Qixiang

