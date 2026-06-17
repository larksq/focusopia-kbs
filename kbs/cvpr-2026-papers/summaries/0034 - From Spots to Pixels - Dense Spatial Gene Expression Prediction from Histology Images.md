---
doc_type: short
full_text: sources/0034 - From Spots to Pixels - Dense Spatial Gene Expression Prediction from Histology Images.md
---

# 0034. From Spots to Pixels: Dense Spatial Gene Expression Prediction from Histology Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Spots to Pixels: Dense Spatial Gene Expression Prediction from Histology Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_From_Spots_to_Pixels_Dense_Spatial_Gene_Expression_Prediction_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_From_Spots_to_Pixels_Dense_Spatial_Gene_Expression_Prediction_from_CVPR_2026_paper.pdf

## Abstract-backed summary

Spatial transcriptomics (ST) measures gene expression at fine-grained spatial resolution, offering
insights into tissue molecular landscapes. Previous methods for spatial gene expression prediction
typically crop spots of interest from histopathology slide images, and train models to map each spot
to a corresponding gene expression profile. However, these methods inherently lose the spatial
resolution in gene expression:1) each spot often contains multiple cells with distinct gene
expression profiles;2) spots are typically defined at fixed spatial resolutions, limiting the
ability to predict gene expression at varying scales. To address these limitations, this paper
presents PixNet, a dense prediction network capable of predicting spatially resolved gene expression
across spots of varying sizes and scales directly from histopathology slide images. Different from
previous methods that map individual spots to gene expression values, we generate a spatially dense
continuous gene expression map from the histopathology slide image, and aggregate values within
spots of interest to predict the gene expression. Our PixNet outperforms state-of-the-art methods on
four common ST datasets in multiple spatial scales. The source code is available at:
https://github.com/wangzrk/From-Spots-to-Pixels.

## Key concepts

- [[concepts/spatial-transcriptomics|Spatial Transcriptomics]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/0034 - From Spots to Pixels - Dense Spatial Gene Expression Prediction from Histology Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Ruikun, Yang, Yan, Pan, Liyuan

