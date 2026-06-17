---
doc_type: short
full_text: sources/1838 - Predicting Spatial Transcriptomics from Histology Images via High-Order Multi-Cell Interaction Modeling.md
---

# 1838. Predicting Spatial Transcriptomics from Histology Images via High-Order Multi-Cell Interaction Modeling

**Source type:** CVPR 2026 accepted paper
**Paper title:** Predicting Spatial Transcriptomics from Histology Images via High-Order Multi-Cell Interaction Modeling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Predicting_Spatial_Transcriptomics_from_Histology_Images_via_High-Order_Multi-Cell_Interaction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Predicting_Spatial_Transcriptomics_from_Histology_Images_via_High-Order_Multi-Cell_Interaction_CVPR_2026_paper.pdf

## Abstract-backed summary

Spatial transcriptomics (ST) links gene expression to tissue architecture and enables predicting
spatial expression from H&E-stained whole-slide images (WSIs). However, existing spot- or
slide-level predictors focus on single-spot features or pairwise relations, failing to capture
high-order, many-to-many cross-cell interactions. As a result, they miss synergistic and
antagonistic effects among multiple neighboring cells. Here, we introduce MCToGene, a scalable and
accurate framework that explicitly models multi-cell interactions via many-body attention with
hierarchical coupling to predict spatial gene expression. MCToGene employs a many-body attention
module to encode high-order, many-to-many cross-cell dependencies, enabling context-aware
microenvironment modeling. To mitigate the combinatorial burden of many-body modeling, we design a
hierarchical interaction module that couples pairwise and many-body representations for feature
aggregation and prediction, preserving many-body expressiveness while controlling computation and
memory. On HEST-1k and STImage-1K4M, MCToGene surpasses state-of-the-art baselines with 7.85%
relative improvement. Ablations confirm that explicit high-order, many-to-many modeling drives these
gains, and visualizations demonstrate that multi-cell interactions are essential for biologically
coherent spatial predictions.

## Key concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/spatial-transcriptomics|Spatial Transcriptomics]]

## Source note

- [[sources/1838 - Predicting Spatial Transcriptomics from Histology Images via High-Order Multi-Cell Interaction Modeling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Youhan, Rao, Jiahua, Du, Kangrui, Xie, Jiancong, Yang, Yuedong

