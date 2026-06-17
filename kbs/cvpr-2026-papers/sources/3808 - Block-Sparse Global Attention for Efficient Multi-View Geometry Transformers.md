---
doc_type: source
venue: CVPR 2026
paper_index: 3808
---

# 3808. Block-Sparse Global Attention for Efficient Multi-View Geometry Transformers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Block-Sparse_Global_Attention_for_Efficient_Multi-View_Geometry_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Block-Sparse_Global_Attention_for_Efficient_Multi-View_Geometry_Transformers_CVPR_2026_paper.pdf
- Authors: Wang, Chung-Shien Brian, Schmidt, Christian, Piekenbrinck, Jens, Leibe, Bastian
- Local PDF: not downloaded

## Linked summary

- [[summaries/3808 - Block-Sparse Global Attention for Efficient Multi-View Geometry Transformers]]

## Concepts

- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/multiview-geometry|Multiview Geometry]]

## Abstract

Efficient and accurate feed-forward multi-view reconstruction has long been an important task in
computer vision. Recent transformer-based models like VGGT, \pi^3 and MapAnything have demonstrated
remarkable performance with relatively simple architectures. However, their scalability is
fundamentally constrained by the quadratic complexity of global attention, which imposes a
significant runtime bottleneck when processing large image sets. In this work, we empirically
analyze the global attention matrix of these models and observe that the probability mass
concentrates on a small subset of patch-patch interactions corresponding to cross-view geometric
correspondences. Building on this insight and inspired by recent advances in large language models,
we propose a training-free, block-sparse replacement for dense global attention, implemented with
highly optimized kernels. Our method accelerates inference by more than 3xwhile maintaining
comparable task performance. Evaluations on a comprehensive suite of multi-view benchmarks
demonstrate that our approach seamlessly integrates into existing global attention-based
architectures such as VGGT, \pi^3, and MapAnything, while substantially improving scalability to
large image collections.

