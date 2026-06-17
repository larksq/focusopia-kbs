---
doc_type: short
full_text: sources/2079 - ART - Articulated Reconstruction Transformer.md
---

# 2079. ART: Articulated Reconstruction Transformer

**Source type:** CVPR 2026 accepted paper
**Paper title:** ART: Articulated Reconstruction Transformer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_ART_Articulated_Reconstruction_Transformer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_ART_Articulated_Reconstruction_Transformer_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce ART, Articulated Reconstruction Transformer--a category-agnostic, feed-forward model
that reconstructs complete 3D articulated objects from only sparse, multi-state RGB images. Previous
methods for articulated object reconstruction either rely on slow optimization with fragile
cross-state correspondences or use feed-forward models limited to specific object categories. In
contrast, ART treats articulated objects as assemblies of rigid parts, formulating reconstruction as
a part-based prediction problem. Our newly designed transformer architecture maps sparse image
inputs to a set of learnable part slots, from which ART jointly decodes unified representations for
individual parts, including their 3D geometry, texture, and explicit articulation parameters. The
resulting reconstructions are physically interpretable and readily exportable to standard simulation
formats. Trained on a large-scale, diverse dataset with per-part supervision, and evaluated across
diverse benchmarks, ART achieves significant improvements over existing baselines and establishes a
new state of the art for articulated object reconstruction from image inputs.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/articulated-object-reconstruction|Articulated Object Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/2079 - ART - Articulated Reconstruction Transformer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zizhang, Zhang, Cheng, Li, Zhengqin, Howard-Jenkins, Henry, Lv, Zhaoyang, Geng, Chen, Wu, Jiajun, Newcombe, Richard, Engel, Jakob, Dong, Zhao

