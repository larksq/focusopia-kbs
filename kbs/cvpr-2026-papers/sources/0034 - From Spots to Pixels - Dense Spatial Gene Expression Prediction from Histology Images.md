---
doc_type: source
venue: CVPR 2026
paper_index: 34
---

# 0034. From Spots to Pixels: Dense Spatial Gene Expression Prediction from Histology Images

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_From_Spots_to_Pixels_Dense_Spatial_Gene_Expression_Prediction_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_From_Spots_to_Pixels_Dense_Spatial_Gene_Expression_Prediction_from_CVPR_2026_paper.pdf
- Authors: Zhang, Ruikun, Yang, Yan, Pan, Liyuan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0034 - From Spots to Pixels - Dense Spatial Gene Expression Prediction from Histology Images]]

## Concepts

- [[concepts/spatial-transcriptomics|Spatial Transcriptomics]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Abstract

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

