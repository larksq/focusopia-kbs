---
doc_type: source
venue: CVPR 2026
paper_index: 1668
---

# 1668. Prototype-Guided Concept Erasure in Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Prototype-Guided_Concept_Erasure_in_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Prototype-Guided_Concept_Erasure_in_Diffusion_Models_CVPR_2026_paper.pdf
- Authors: Cai, Yuze, Lu, Jiahao, Shi, Hongxiang, Zhou, Yichao, Lu, Hong
- Local PDF: not downloaded

## Linked summary

- [[summaries/1668 - Prototype-Guided Concept Erasure in Diffusion Models]]

## Concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Concept erasure is extensively utilized in image generation to prevent text-to-image models from
generating undesired content. Existing methods can effectively erase narrow concepts that are
specific and concrete, such as distinct intellectual properties (e.g. Pikachu) or recognizable
characters (e.g. Elon Musk). However, their performance degrades on broad concepts such as "sexual"
or "violent", whose wide scope and multi-faceted nature make them difficult to erase reliably.To
overcome this limitation, we exploit the model's intrinsic embedding geometry to identify latent
embeddings that encode a given concept. By clustering these embeddings, we derive a set of concept
prototypes that summarize the model's internal representations of the concept, and employ them as
negative conditioning signals during inference to achieve precise and reliable erasure. Extensive
experiments across multiple benchmarks show that our approach achieves substantially more reliable
removal of broad concepts while preserving overall image quality, marking a step towards safer and
more controllable image generation.

