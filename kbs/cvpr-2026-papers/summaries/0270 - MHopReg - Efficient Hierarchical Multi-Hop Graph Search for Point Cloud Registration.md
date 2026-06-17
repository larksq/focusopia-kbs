---
doc_type: short
full_text: sources/0270 - MHopReg - Efficient Hierarchical Multi-Hop Graph Search for Point Cloud Registration.md
---

# 0270. MHopReg: Efficient Hierarchical Multi-Hop Graph Search for Point Cloud Registration

**Source type:** CVPR 2026 accepted paper
**Paper title:** MHopReg: Efficient Hierarchical Multi-Hop Graph Search for Point Cloud Registration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_MHopReg_Efficient_Hierarchical_Multi-Hop_Graph_Search_for_Point_Cloud_Registration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_MHopReg_Efficient_Hierarchical_Multi-Hop_Graph_Search_for_Point_Cloud_Registration_CVPR_2026_paper.pdf

## Abstract-backed summary

Outlier rejection for correspondence-based point cloud registration confronts two fundamental
challenges in real-world scenarios. First, low-overlap regions yield sparse and fragmented inlier
distributions that are difficult to discover using conventional one-step global search strategies.
Second, large-scale scenes present dense correspondence inputs that impose stringent requirements on
the accuracy-efficiency trade-off of search algorithms. To this end, we propose a hierarchical
multi-hop graph search framework that progressively refines correspondences to address these
challenges. Our method constructs a compatibility graph with transformation-invariant embeddings to
predict correspondence confidence, establishing the foundation for cluster-balanced seed sampling
that ensures comprehensive coverage across fragmented regions. These strategically selected seeds
subsequently drive hierarchical multi-hop expansion, progressively discovering inliers through
multi-resolution graph layers while circumventing the high complexity of exhaustive global search.
Finally, distribution-aware ranking jointly evaluates geometric consistency and spatial coverage to
select well-distributed transformations from multiple hypotheses. Experiments on 3DMatch, 3DLoMatch,
and KITTI demonstrate that our method achieves highly competitive performance compared to existing
methods in both low-overlap and large-scale scenarios.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/0270 - MHopReg - Efficient Hierarchical Multi-Hop Graph Search for Point Cloud Registration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Yue, Xiao, Feng, Yuan, Yongzhe, Li, Hao, Feng, Kaiyuan, Gong, Maoguo, Miao, Qiguang, Ma, Wenping

