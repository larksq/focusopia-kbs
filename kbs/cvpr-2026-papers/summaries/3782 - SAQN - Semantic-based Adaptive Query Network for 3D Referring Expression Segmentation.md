---
doc_type: short
full_text: sources/3782 - SAQN - Semantic-based Adaptive Query Network for 3D Referring Expression Segmentation.md
---

# 3782. SAQN: Semantic-based Adaptive Query Network for 3D Referring Expression Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAQN: Semantic-based Adaptive Query Network for 3D Referring Expression Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_SAQN_Semantic-based_Adaptive_Query_Network_for_3D_Referring_Expression_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_SAQN_Semantic-based_Adaptive_Query_Network_for_3D_Referring_Expression_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Referring Expression Segmentation (3D-RES) aims to segment objects in point clouds according to
language descriptions. Unlike common practices in 2D that utilize learnable query embeddings, recent
3D-RES methods typically generate queries directly from 3D points. However, this direct coupling of
queries to raw point clouds introduces new challenges: an impractically large number of queries
derived from massive point cloud data and a reliance on non-deterministic sampling algorithms. In
this paper, we propose a Semantic-based Adaptive Query Network (SAQN), which introduces a novel
query strategy for 3D-RES. Instead of generating queries from points, SAQN employs a learnable query
vector for each semantic class. This approach drastically reduces the number of queries while
maintaining the advantage of avoiding Hungarian matching through implicit class alignment.
Additionally, to address potential cross-object ambiguity within semantic classes, we introduce
supplementary queries that are adaptively fused with each class query to disambiguate and enrich
representations. Comprehensive experiments show that SAQN achieves state-of-the-art performance
while reducing the number of queries.

## Key concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/3782 - SAQN - Semantic-based Adaptive Query Network for 3D Referring Expression Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Jiale, Wang, Shangfei

