---
doc_type: short
full_text: sources/1132 - CompetitorFormer - Mitigating Query Conflicts for 3D Instance Segmentation via Competitive Strategy.md
---

# 1132. CompetitorFormer: Mitigating Query Conflicts for 3D Instance Segmentation via Competitive Strategy

**Source type:** CVPR 2026 accepted paper
**Paper title:** CompetitorFormer: Mitigating Query Conflicts for 3D Instance Segmentation via Competitive Strategy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_CompetitorFormer_Mitigating_Query_Conflicts_for_3D_Instance_Segmentation_via_Competitive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_CompetitorFormer_Mitigating_Query_Conflicts_for_3D_Instance_Segmentation_via_Competitive_CVPR_2026_paper.pdf

## Abstract-backed summary

Transformer-based approaches have recently become the dominant paradigm for 3D instance
segmentation. These methods typically employ a multi-layer decoder that iteratively refines a set of
learnable queries into instance mask predictions. However, we observe that multiple queries often
target the same instance simultaneously, leading to fragmented masks for a single object. We define
this phenomenon as inter-query competition, which slows convergence and limits segmentation
accuracy. To address this problem, we present CompetitorFormer, a novel framework designed for
Transformer-based methods. Our method mitigates inter-query competition by explicitly modeling the
competitive relationships among queries. Specifically, we introduce a Query Competition Layer before
each decoder stage to construct a dynamic competitive landscape, allowing each query to perceive its
relative importance. In addition, the proposed Relative Relationship Encoding and Rank
Cross-Attention modules enhance both self-attention and cross-attention by prioritizing dominant
queries. Extensive experiments show that our approach converges faster and achieves superior
performance on the ScanNetV2, ScanNet++V2, ScanNet200, and S3DIS datasets. Code is available at
https://github.com/DuanchuWang/CompetitorFormer.

## Key concepts

- [[concepts/3d-point-cloud-segmentation|3D Point Cloud Segmentation]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/1132 - CompetitorFormer - Mitigating Query Conflicts for 3D Instance Segmentation via Competitive Strategy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Duanchu, Yang, Junjie, Gong, Haoran, Liu, Jing, Wang, Di

