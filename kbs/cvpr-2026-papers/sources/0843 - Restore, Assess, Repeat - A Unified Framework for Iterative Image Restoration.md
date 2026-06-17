---
doc_type: source
venue: CVPR 2026
paper_index: 843
---

# 0843. Restore, Assess, Repeat: A Unified Framework for Iterative Image Restoration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Restore_Assess_Repeat_A_Unified_Framework_for_Iterative_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Restore_Assess_Repeat_A_Unified_Framework_for_Iterative_Image_Restoration_CVPR_2026_paper.pdf
- Authors: Chen, I-Hsiang, Hadji, Isma, Sanchez, Enrique, Bulat, Adrian, Kuo, Sy-Yen, Timofte, Radu, Tzimiropoulos, Georgios, Martinez, Brais
- Local PDF: not downloaded

## Linked summary

- [[summaries/0843 - Restore, Assess, Repeat - A Unified Framework for Iterative Image Restoration]]

## Concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/image-restoration|Image Restoration]]

## Abstract

Image restoration aims to recover high quality images from inputs degraded by various factors, such
as adverse weather, blur, or low light. While recent studies have shown remarkable progress across
individual or unified restoration tasks, they still suffer from limited generalization and
inefficiency when handling unknown or composite degradations. To address these limitations, we
propose RAR, a Restore, Assess and Repeat process, that integrates Image Quality Assessment (IQA)
and Image Restoration (IR) into a unified framework to iteratively and efficiently achieve high
quality image restoration. Specifically, we introduce a restoration process that operates entirely
in the latent domain to jointly perform degradation identification, image restoration, and quality
verification. The resulting model is fully trainable end to end and allows for an all-in-one assess
and restore approach that dynamically adapts the restoration process. Also, the tight integration of
IQA and IR into a unified model minimizes the latency and information loss that typically arises
from keeping the two modules disjoint, (e.g. during image and/or text decoding). Extensive
experiments show that our approach consistent improvements under single, unknown and composite
degradations, thereby establishing a new state-of-the-art.

