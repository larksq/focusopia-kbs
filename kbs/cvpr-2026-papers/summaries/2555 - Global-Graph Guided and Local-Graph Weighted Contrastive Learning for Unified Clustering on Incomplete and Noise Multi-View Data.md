---
doc_type: short
full_text: sources/2555 - Global-Graph Guided and Local-Graph Weighted Contrastive Learning for Unified Clustering on Incomplete and Noise Multi-View Data.md
---

# 2555. Global-Graph Guided and Local-Graph Weighted Contrastive Learning for Unified Clustering on Incomplete and Noise Multi-View Data

**Source type:** CVPR 2026 accepted paper
**Paper title:** Global-Graph Guided and Local-Graph Weighted Contrastive Learning for Unified Clustering on Incomplete and Noise Multi-View Data
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_Global-Graph_Guided_and_Local-Graph_Weighted_Contrastive_Learning_for_Unified_Clustering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_Global-Graph_Guided_and_Local-Graph_Weighted_Contrastive_Learning_for_Unified_Clustering_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, contrastive learning (CL) plays an important role in exploring complementary information
for multi-view clustering (MVC) and has attracted increasing attention. Nevertheless, real-world
multi-view data suffer from data incompleteness or noise, resulting in rare-paired samples or
mis-paired samples which significantly challenge the effectiveness of CL-based MVC. That is,
rare-paired issue prevents MVC from extracting sufficient multi-view complementary information, and
mis-paired issue causes contrastive learning to optimize the model in the wrong direction. To
address these issues, we propose a unified CL-based MVC framework for enhancing clustering
effectiveness on incomplete and noise multi-view data. First, to mitigate the rare-paired issue, we
design a global-graph guided contrastive learning, where all view samples construct a global-view
affinity graph to form new sample pairs for fully exploring complementary information. Second, to
overcome the mis-paired issue, we propose a local-graph weighted contrastive learning, which
leverages local neighbors to generate pair-wise weights to adaptively strength or weaken the
pair-wise contrastive learning. Our method is imputation-free and can be integrated into a unified
global-local graph-guided contrastive learning framework. Extensive experiments on both incomplete
and noise settings of multi-view data demonstrate that our method achieves superior performance
compared with state-of-the-art approaches.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]

## Source note

- [[sources/2555 - Global-Graph Guided and Local-Graph Weighted Contrastive Learning for Unified Clustering on Incomplete and Noise Multi-View Data]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Hongqing, Xu, Jie, Yang, Wenyuan, Zhu, Yonghua, Wen, Guoqiu, Zhu, Xiaofeng

