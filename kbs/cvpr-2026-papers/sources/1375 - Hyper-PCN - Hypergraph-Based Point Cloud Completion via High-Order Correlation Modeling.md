---
doc_type: source
venue: CVPR 2026
paper_index: 1375
---

# 1375. Hyper-PCN: Hypergraph-Based Point Cloud Completion via High-Order Correlation Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Hyper-PCN_Hypergraph-Based_Point_Cloud_Completion_via_High-Order_Correlation_Modeling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Hyper-PCN_Hypergraph-Based_Point_Cloud_Completion_via_High-Order_Correlation_Modeling_CVPR_2026_paper.pdf
- Authors: Li, Linfei, Tan, Pei, Li, Siqi, Zou, Changqing, Gao, Yue
- Local PDF: not downloaded

## Linked summary

- [[summaries/1375 - Hyper-PCN - Hypergraph-Based Point Cloud Completion via High-Order Correlation Modeling]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/point-cloud-completion|Point Cloud Completion]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Abstract

Point cloud completion is an important yet challenging problem in 3D computer vision, which aims to
reconstruct complete and dense 3D shapes from partial point clouds. Although transformer-based and
geometry-based approaches have made significant progress, they often struggle to capture the
complex, high-order correlations inherent in point clouds. To address this limitation, we propose
Hyper-PCN, a point cloud completion framework that leverages hypergraphs to explicitly model
complex, higher-order correlations within incomplete inputs for more accurate completion. It
comprises two key modules: Hyper Refinement Stack, designed to progressively capture coarse-to-fine
high-order correlations through a series of hypergraph learning stages, and Anchor-based Hypergraph
Neural Network, which employs a two-stage sampling strategy to construct collaborative hypergraphs,
ensuring robust modeling of global structures. Extensive experiments on multiple datasets
demonstrate that our approach consistently outperforms state-of-the-art methods.

