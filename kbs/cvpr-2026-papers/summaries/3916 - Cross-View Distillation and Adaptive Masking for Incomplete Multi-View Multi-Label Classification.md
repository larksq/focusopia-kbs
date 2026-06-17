---
doc_type: short
full_text: sources/3916 - Cross-View Distillation and Adaptive Masking for Incomplete Multi-View Multi-Label Classification.md
---

# 3916. Cross-View Distillation and Adaptive Masking for Incomplete Multi-View Multi-Label Classification

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cross-View Distillation and Adaptive Masking for Incomplete Multi-View Multi-Label Classification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Cross-View_Distillation_and_Adaptive_Masking_for_Incomplete_Multi-View_Multi-Label_Classification_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Cross-View_Distillation_and_Adaptive_Masking_for_Incomplete_Multi-View_Multi-Label_Classification_CVPR_2026_paper.pdf

## Abstract-backed summary

While existing incomplete multi-view multi-label learning methods have achieved promising
performance, few studies have focused on the issue of multi-view imbalance. Existing methods using
gradient modulation or alternating optimization strategies alleviate this problem but often
oversimplify the interaction between views, resulting in persistently poor performance. In response
to the challenge, we propose the Cross-view Distillation and Adaptive Masking (CDAM) framework, a
novel approach designed to achieve balanced multi-view optimization for the challenging double
incomplete multi-view multi-label learning tasks. First, to overcome the performance bottleneck of
views, we design a cross-view distillation module. This module aligns low-quality student
representations with high-quality teacher representations, thereby effectively mitigating the
multi-view imbalance problem. Second, recognizing that distillation may not rectify all low-quality
views, we introduce a subsequent adaptive masking module to perform an explicit quality assessment.
This module dynamically identifies and masks out any remaining unreliable representations before
multi-view fusion, thus preventing low-quality information from corrupting the fused representation.
Extensive comparisons with nine state-of-the-art methods on six datasets validate the effectiveness
and stability of our method.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/3916 - Cross-View Distillation and Adaptive Masking for Incomplete Multi-View Multi-Label Classification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yadong, Li, Qiaoqi, Wang, Yueying, Fei, Lunke, Wen, Jie

