---
doc_type: short
full_text: sources/0081 - ExtrinSplat - Decoupling Geometry and Semantics for Open-Vocabulary Understanding in 3D Gaussian Splatting.md
---

# 0081. ExtrinSplat: Decoupling Geometry and Semantics for Open-Vocabulary Understanding in 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** ExtrinSplat: Decoupling Geometry and Semantics for Open-Vocabulary Understanding in 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ding_ExtrinSplat_Decoupling_Geometry_and_Semantics_for_Open-Vocabulary_Understanding_in_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ding_ExtrinSplat_Decoupling_Geometry_and_Semantics_for_Open-Vocabulary_Understanding_in_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

Lifting 2D open-vocabulary understanding into 3D Gaussian Splatting (3DGS) scenes is a critical
challenge. Mainstream methods, built on an embedding paradigm, suffer from three key flaws: (i)
geometry-semantic inconsistency, where points, rather than objects, serve as the semantic basis,
limiting semantic fidelity; (ii) semantic bloat from injecting gigabytes of feature data into the
geometry; and (iii) semantic rigidity, as one feature per Gaussian struggles to capture rich
polysemy. To overcome these limitations, we introduce ExtrinSplat, a framework built on the
extrinsic paradigm that decouples geometry from semantics. Instead of embedding features,
ExtrinSplat clusters Gaussians into multi-granularity, overlapping 3D object groups. A
Vision-Language Model (VLM) then interprets these groups to generate lightweight textual hypotheses,
creating an extrinsic index layer that natively supports complex polysemy. By replacing costly
feature embedding with lightweight indices, ExtrinSplat reduces scene adaptation time from hours to
minutes and lowers storage overhead by several orders of magnitude. On benchmark tasks for
open-vocabulary 3D object selection and semantic segmentation, ExtrinSplat outperforms established
embedding-based frameworks, validating the efficacy and efficiency of the proposed extrinsic
paradigm.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/0081 - ExtrinSplat - Decoupling Geometry and Semantics for Open-Vocabulary Understanding in 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ding, Jiayu, Liu, Xinpeng, Pan, Zhiyi, Long, Shiqiang, Li, Ge

