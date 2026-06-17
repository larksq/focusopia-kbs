---
doc_type: short
full_text: sources/1630 - Cluster-aware Anchor Learning for Multi-View Clustering.md
---

# 1630. Cluster-aware Anchor Learning for Multi-View Clustering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cluster-aware Anchor Learning for Multi-View Clustering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Cluster-aware_Anchor_Learning_for_Multi-View_Clustering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Cluster-aware_Anchor_Learning_for_Multi-View_Clustering_CVPR_2026_paper.pdf

## Abstract-backed summary

Anchor-based multi-view clustering is attractive for its efficiency, yet most methods fix the number
of anchors a priori, implicitly assuming uniform needs across clusters. In practice, clusters differ
in information richness, scale, and intrinsic structure, motivating adaptive per-cluster anchor
allocation. We propose Cluster-aware Anchor Learning (CAL), which learns a consensus anchor matrix
and organizes its columns into cluster-specific anchor groups. CAL imposes an l2,1-norm
column-sparsity penalty on each group to suppress redundancy and preserve cluster-discriminative
features, thereby automatically determining how many anchors each cluster retains. To further
enhance separability, CAL introduces an inter-cluster regularization that constrains relationships
among groups, promoting mutual dissimilarity. This data-driven design learns higher-quality,
cluster-aware anchors and yields a more discriminative representation matrix across multiple views.
Extensive experiments on multiple benchmarks show that CAL outperforms state-of-the-art multi-view
clustering methods, demonstrating superior effectiveness, robustness, and adaptability to
heterogeneous cluster structures.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/1630 - Cluster-aware Anchor Learning for Multi-View Clustering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Zhe, Meng, Fanhui, Xu, Tianyang, Wu, Xiao-Jun

