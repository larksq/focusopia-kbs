---
doc_type: source
venue: CVPR 2026
paper_index: 1164
---

# 1164. DuetSVG: Unified Multimodal SVG Generation with Internal Visual Guidance

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_DuetSVG_Unified_Multimodal_SVG_Generation_with_Internal_Visual_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_DuetSVG_Unified_Multimodal_SVG_Generation_with_Internal_Visual_Guidance_CVPR_2026_paper.pdf
- Authors: Zhang, Peiying, Zhao, Nanxuan, Fisher, Matthew, Xu, Yiran, Liao, Jing, Liu, Difan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1164 - DuetSVG - Unified Multimodal SVG Generation with Internal Visual Guidance]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-vectorization|Image Vectorization]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recent vision-language model (VLM)-based approaches have achieved impressive results on SVG
generation. However, because they generate only text and lack visual signals during decoding, they
often struggle with complex semantics and fail to produce visually appealing or geometrically
coherent SVGs. We introduce DuetSVG, a unified multimodal model that jointly generates image tokens
and corresponding SVG tokens in an end-to-end manner. DuetSVG is trained on both image and SVG
datasets. At inference, we apply a novel test-time scaling strategy that leverages the model's
native visual predictions as guidance to improve SVG decoding quality. Extensive experiments show
that our method outperforms existing methods, producing visually faithful, semantically aligned, and
syntactically clean SVGs across a wide range of applications.

