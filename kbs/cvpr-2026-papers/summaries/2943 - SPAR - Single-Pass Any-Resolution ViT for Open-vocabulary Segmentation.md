---
doc_type: short
full_text: sources/2943 - SPAR - Single-Pass Any-Resolution ViT for Open-vocabulary Segmentation.md
---

# 2943. SPAR: Single-Pass Any-Resolution ViT for Open-vocabulary Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SPAR: Single-Pass Any-Resolution ViT for Open-vocabulary Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kombol_SPAR_Single-Pass_Any-Resolution_ViT_for_Open-vocabulary_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kombol_SPAR_Single-Pass_Any-Resolution_ViT_for_Open-vocabulary_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Foundational Vision Transformers (ViTs) have limited effectiveness in tasks requiring fine-grained
spatial understanding, due to their fixed pre-training resolution and inherently coarse patch-level
representations. These challenges are especially pronounced in dense prediction scenarios, such as
open-vocabulary segmentation with ViT-based vision-language models, where high-resolution inputs are
essential for accurate pixel-level reasoning. Existing approaches typically process large-resolution
images using a sliding-window strategy at the pre-training resolution. While this improves accuracy
through finer strides, it comes at a significant computational cost. We introduce SPAR: Single-Pass
Any-Resolution ViT, a resolution-agnostic dense feature extractor designed for efficient
high-resolution inference. We distill the spatial reasoning capabilities of a finely-strided,
sliding-window teacher into a single-pass student using a feature regression loss, without requiring
architectural changes or pixel-level supervision. Applied to open-vocabulary segmentation, SPAR
improves single-pass baselines by up to 10.5 mIoU and even surpasses the teacher, demonstrating
effectiveness in efficient, high-resolution reasoning. Code: https://github.com/naomikombol/SPAR

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2943 - SPAR - Single-Pass Any-Resolution ViT for Open-vocabulary Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kombol, Naomi, Martinović, Ivan, Šegvić, Siniša, Tolias, Giorgos

