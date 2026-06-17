---
doc_type: source
venue: CVPR 2026
paper_index: 982
---

# 0982. Global-Aware Edge Prioritization for Pose Graph Initialization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_Global-Aware_Edge_Prioritization_for_Pose_Graph_Initialization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_Global-Aware_Edge_Prioritization_for_Pose_Graph_Initialization_CVPR_2026_paper.pdf
- Authors: Wei, Tong, Tolias, Giorgos, Matas, Jiri, Barath, Daniel
- Local PDF: not downloaded

## Linked summary

- [[summaries/0982 - Global-Aware Edge Prioritization for Pose Graph Initialization]]

## Concepts

- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

The pose graph is a core component of Structure-from-Motion (SfM), where images act as nodes and
edges encode relative poses. Since geometric verification is expensive, SfM pipelines restrict the
pose graph to a sparse set of candidate edges, making initialization critical. Existing methods rely
on image retrieval to connect each image to its k nearest neighbors, treating pairs independently
and ignoring global consistency. We address this limitation through the concept of edge
prioritization, ranking candidate edges by their utility for SfM. Our approach has three components:
(1) a GNN trained with SfM-derived supervision to predict globally consistent edge reliability; (2)
multi-minimal-spanning-tree-based pose graph construction guided by these ranks; and (3)
connectivity-aware score modulation that reinforces weak regions and reduces graph diameter. This
globally informed initialization yields more reliable and compact pose graphs, improving
reconstruction accuracy in sparse and high-speed settings and outperforming SOTA retrieval methods
on ambiguous scenes. The code and trained models are available at
https://github.com/weitong8591/global_edge_prior.

