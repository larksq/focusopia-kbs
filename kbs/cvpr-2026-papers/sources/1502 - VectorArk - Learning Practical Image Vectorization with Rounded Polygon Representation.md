---
doc_type: source
venue: CVPR 2026
paper_index: 1502
---

# 1502. VectorArk: Learning Practical Image Vectorization with Rounded Polygon Representation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gehlaut_VectorArk_Learning_Practical_Image_Vectorization_with_Rounded_Polygon_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gehlaut_VectorArk_Learning_Practical_Image_Vectorization_with_Rounded_Polygon_Representation_CVPR_2026_paper.pdf
- Authors: Gehlaut, Tarun, Liu, Difan, Bansal, Charu, Malani, Krutik, Chakraborty, Souymodip, Phogat, Ankit, Fisher, Matthew, Batra, Vineet
- Local PDF: not downloaded

## Linked summary

- [[summaries/1502 - VectorArk - Learning Practical Image Vectorization with Rounded Polygon Representation]]

## Concepts

- [[concepts/image-vectorization|Image Vectorization]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recent vision-language model (VLM)-based approaches have achieved impressive results on image
vectorization tasks. However, they are typically evaluated on synthetic benchmarks, where clean SVGs
are rasterized at high resolution and then re-vectorized. As a result, these methods generalize
poorly to real-world scenarios, such as images with unknown rasterization methods or those generated
by text-to-image models.We introduce VectorArk, a new VLM-based model designed for robust and
practical image vectorization. VectorArk employs a novel rounded polygon representation that
simplifies the learning process while naturally producing smooth, visually appealing primitives. We
also propose a degradation model that enhances robustness across diverse and imperfect inputs.Our
experiments show that, in contrast to previous methods, VectorArk achieves superior geometric
completeness and artifact suppression across multiple datasets, with comprehensive ablations
validating the contribution of each component.

