---
doc_type: short
full_text: sources/1260 - GGPT - Geometry-Grounded Point Transformer.md
---

# 1260. GGPT: Geometry-Grounded Point Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** GGPT: Geometry-Grounded Point Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_GGPT_Geometry-Grounded_Point_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_GGPT_Geometry-Grounded_Point_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent feed-forward networks have achieved remarkable progress in sparse-view 3D reconstruction by
predicting dense point maps directly from RGB images. However, they often suffer from geometric
inconsistencies and limited fine-grained accuracy due to the absence of explicit multi-view
constraints. We introduce the Geometry-Grounded Point Transformer (GGPT), a framework that augments
feed-forward reconstruction with reliable sparse geometric guidance. We first propose an improved
Structure-from-Motion pipeline based on dense feature matching and lightweight geometric
optimisation to efficiently estimate accurate camera poses and partial 3D point clouds from sparse
input views. We propose a geometry-guided 3D point transformer that refines dense point maps under
explicit partial-geometry supervision using an optimised guidance encoding. Extensive experiments
demonstrate that our method provides a principled mechanism for integrating geometric priors with
dense feed-forward predictions, producing reconstructions that are both geometrically consistent and
spatially complete, recovering fine structures and filling gaps in textureless areas.Trained solely
on ScanNet++ with VGGT predictions, GGPT generalises across architectures and datasets,
substantially outperforming state-of-the-art feed-forward 3D reconstruction models in both in-domain
and out-of-domain settings.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/1260 - GGPT - Geometry-Grounded Point Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Yutong, Wang, Yiming, Zhang, Xucong, Prokudin, Sergey, Tang, Siyu

