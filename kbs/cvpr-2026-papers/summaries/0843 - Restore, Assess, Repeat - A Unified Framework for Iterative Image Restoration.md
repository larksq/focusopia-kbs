---
doc_type: short
full_text: sources/0843 - Restore, Assess, Repeat - A Unified Framework for Iterative Image Restoration.md
---

# 0843. Restore, Assess, Repeat: A Unified Framework for Iterative Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Restore, Assess, Repeat: A Unified Framework for Iterative Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Restore_Assess_Repeat_A_Unified_Framework_for_Iterative_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Restore_Assess_Repeat_A_Unified_Framework_for_Iterative_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/image-restoration|Image Restoration]]

## Source note

- [[sources/0843 - Restore, Assess, Repeat - A Unified Framework for Iterative Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, I-Hsiang, Hadji, Isma, Sanchez, Enrique, Bulat, Adrian, Kuo, Sy-Yen, Timofte, Radu, Tzimiropoulos, Georgios, Martinez, Brais

